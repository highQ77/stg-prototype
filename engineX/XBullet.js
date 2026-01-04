import { XSprite } from "./XSprite.js";

export class XPlayerBullet {
    static _tex
    static get texture() {
        if (!XPlayerBullet._tex) {
            let tex = document.createElement('canvas').getContext('2d')
            tex.canvas.width = 20
            tex.canvas.height = 40

            tex.lineWidth = 5
            tex.beginPath()
            let g = tex.createLinearGradient(0, 0, 0, tex.canvas.height)
            g.addColorStop(1, 'rgba(255, 255, 255, 0)')
            g.addColorStop(0, '#d0a3f899')
            tex.strokeStyle = g
            tex.moveTo(0, 0)
            tex.lineTo(0, tex.canvas.height)
            tex.moveTo(tex.canvas.width, 0)
            tex.lineTo(tex.canvas.width, tex.canvas.height)
            tex.stroke()
            XPlayerBullet._tex = tex
        }
        return XPlayerBullet._tex
    }
}

export class XBullet extends XSprite {

    constructor(ctx, x, y, tex) {
        super(ctx)
        this.tex = tex
        this.x = x
        this.y = y
    }

    hitTest(sprite, dist) {
        return Math.hypot(this.x - sprite.x - sprite.tex.canvas.width / 4, this.y - sprite.y) < dist
    }

    loop() {
        this.y -= this.tex.canvas.height / 1.5

        this.ctx.drawImage(this.tex.canvas, this.x + 5, this.y + 15)

        super.loop()

        if (this.y < -this.tex.canvas.height) this.destroy()
    }

    destroy() {
        this.ctx = null
    }
}