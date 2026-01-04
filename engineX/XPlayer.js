import { XBullet, XPlayerBullet } from "./XBullet.js";
import { XHitParticle, XParticle, XPolyExplode } from "./XParticle.js";
import { XSprite } from "./XSprite.js";

export class XPlayer extends XSprite {

    keyState = {}
    bullets = []
    hitParticles = []
    ctx

    constructor(ctx) {
        super(ctx)
        this.ctx = ctx
        this.tex = this.texture()
        this.setup(this.tex)
    }

    setup(tex) {
        this.v = 7
        this.x = (this.ctx.canvas.width - tex.canvas.width) / 2
        this.y = this.ctx.canvas.height - 50
        window.onkeydown = e => {
            this.keyState[e.key] = true
        }
        window.onkeyup = e => {
            delete this.keyState[e.key]
        }
    }

    texture() {
        let tex = document.createElement('canvas').getContext('2d')
        tex.canvas.width = 30
        tex.canvas.height = 38

        tex.lineWidth = 2

        // back
        tex.beginPath()
        tex.strokeStyle = 'white'
        tex.fillStyle = '#333'
        tex.moveTo(15, 0)
        tex.lineTo(0, 38)
        tex.lineTo(30, 38)
        tex.lineTo(15, 0)
        tex.fill()
        tex.stroke()

        // front
        tex.beginPath()
        tex.strokeStyle = '#99b3ffFF'
        tex.fillStyle = 'white'
        tex.moveTo(15, 5)
        tex.lineTo(5, 38)
        tex.lineTo(25, 38)
        tex.lineTo(15, 5)
        tex.fill()
        tex.stroke()
        tex.closePath()

        // bottom
        tex.beginPath()
        tex.fillStyle = 'black'
        tex.moveTo(15, 10)
        tex.lineTo(5, 36)
        tex.lineTo(25, 36)
        tex.lineTo(15, 10)
        tex.fill()
        tex.closePath()


        return tex
    }

    loop(enemy) {
        let keyState = this.keyState
        let v = this.v

        // combine x y move
        if ((keyState['ArrowLeft'] || keyState['ArrowRight']) && (keyState['ArrowUp'] || keyState['ArrowDown'])) {
            v = v / Math.sqrt(2)
        }

        // move horizontal
        if (keyState['ArrowLeft']) this.x -= v
        else if (keyState['ArrowRight']) this.x += v

        // move vertical
        if (keyState['ArrowUp']) this.y -= v
        else if (keyState['ArrowDown']) this.y += v

        // x y move limitation
        if (this.y > this.ctx.canvas.height - this.tex.canvas.height) this.y = this.ctx.canvas.height - this.tex.canvas.height
        else if (this.y < 0) this.y = 0
        if (this.x > this.ctx.canvas.width - this.tex.canvas.width) this.x = this.ctx.canvas.width - this.tex.canvas.width
        else if (this.x < 0) this.x = 0

        // shoot bullet
        if (keyState[' ']) {
            this.bullets.push(new XBullet(this.ctx, this.x, this.y, XPlayerBullet.texture))
        }

        // delete unused bullet
        this.bullets = this.bullets.filter(f => f.ctx)

        // update bullet
        this.bullets.forEach(b => b.loop())

        // hit bullet explode effect
        enemy.forEach(e => {
            let hits = this.bullets.filter(b => {
                let isHit = b.hitTest(e, 30)
                if (isHit) e.hp--
                if (e.hp <= 0 && !e.explode) { // additional check
                    e.explode = true
                    e.y = -100 // temprary (????????? 🚧)
                    // console.log(e, 'test')
                    this.hitParticles.push(new XParticle(this.ctx, b.x, b.y, XPolyExplode))
                }
                return isHit
            })
            hits.forEach(h => {
                let idx = this.bullets.findIndex(b => b == h)
                this.bullets.splice(idx, 1)
                this.hitParticles.push(new XParticle(this.ctx, h.x, h.y, XHitParticle))
                h.ctx = null
            })
        })

        // particles
        this.hitParticles = this.hitParticles.filter(p => p.ctx)

        // update particles
        this.hitParticles.forEach(b => b.loop())

        // draw player
        this.ctx.drawImage(this.tex.canvas, this.x, this.y)

        super.loop()
    }

}