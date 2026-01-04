import { XSprite } from "./XSprite.js";

export class XHitParticle {
    static _tex
    static get texture() {
        if (!XHitParticle._tex) {
            let tex = document.createElement('canvas').getContext('2d')
            tex.canvas.width = 10
            tex.canvas.height = 10

            tex.beginPath()
            let g = tex.createLinearGradient(0, 0, 0, tex.canvas.height)
            g.addColorStop(1, '#99b3ffcc')
            g.addColorStop(0, '#f74e11ff ')
            tex.fillStyle = g
            tex.arc(tex.canvas.width / 2, tex.canvas.height / 2, 10, 0, Math.PI * 2)
            tex.fill()

            XHitParticle._tex = tex
        }
        return XHitParticle._tex
    }

    static setDraw(inst) {
        this.o -= 0.05
        if (this.o <= 0) this.o = 0
        let x = inst.x + inst.r * Math.cos(inst.a)
        let y = inst.y + inst.r * Math.sin(inst.a)
        inst.r += 10
        inst.ctx.globalAlpha = inst.o
        inst.ctx.drawImage(inst.tex.canvas, x + 10, y + 5)
        inst.ctx.globalAlpha = 1
    }
}

export class XPolyExplode {
    static _tex
    static get texture() {
        if (!XPolyExplode._tex) {
            let tex = document.createElement('canvas').getContext('2d')
            tex.canvas.width = 80
            tex.canvas.height = 80
            let x = tex.canvas.width / 2
            let y = tex.canvas.height / 2

            let R = tex.canvas.width / 2.3
            tex.lineWidth = 10
            tex.beginPath()
            let g = tex.createRadialGradient(x, y, 0, x, y, R)
            g.addColorStop(1, 'rgba(247, 78, 17, 0.09)')
            g.addColorStop(.5, '#f75e1166')
            g.addColorStop(0, '#f74e11ff')
            tex.strokeStyle = g
            tex.arc(tex.canvas.width / 2, tex.canvas.height / 2, R, 0, 2 * Math.PI)
            tex.stroke()

            // tex.canvas.style.outline = '1px solid white'
            // tex.canvas.style.position = 'fixed'
            // tex.canvas.style.left = '0px'
            // tex.canvas.style.top = '0px'
            // tex.canvas.style.zIndex = '999'
            // document.body.appendChild(tex.canvas)

            XPolyExplode._tex = tex
        }
        return XPolyExplode._tex
    }

    static setDraw(inst) {
        this.o -= 0.025
        if (this.o <= 0) this.o = 0
        inst.r += 5
        inst.ctx.globalAlpha = inst.o
        inst.ctx.drawImage(inst.tex.canvas, inst.x - inst.tex.canvas.width / 2 + 15 - this.r, inst.y - inst.tex.canvas.height / 2 + 10 - this.r, inst.tex.canvas.width + this.r * 2, inst.tex.canvas.height + this.r * 2)
        inst.ctx.globalAlpha = 1
    }
}

export class XParticle extends XSprite {

    r = 30
    draw

    constructor(ctx, x, y, type) {
        super(ctx)
        this.ctx = ctx
        this.tex = type.texture
        this.draw = type.setDraw
        this.x = x
        this.y = y
        this.o = .5 + Math.random() * .5
        this.a = Math.PI * Math.random()
    }

    loop() {


        this.draw && this.draw(this)

        super.loop()

        if (this.o == 0) this.destroy()
    }

    destroy() {
        this.draw = null
        this.ctx = null
    }

}