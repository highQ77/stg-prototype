import { XSprite } from "./XSprite.js";

export class XStarLines extends XSprite {

    constructor(ctx) {
        super(ctx)
        this.tex = this.texture()
        this.setup()
    }

    setup() {
        let ctx = this.ctx
        this.w = 20
        this.h = 20 + 1000 * Math.random()
        this.v = this.h / 30
        this.x = ctx.canvas.width * Math.random()
        this.y = -this.h - 500 * Math.random()
    }

    texture() {
        let tex = document.createElement('canvas').getContext('2d')
        tex.fillStyle = '#FFFFFF'
        tex.beginPath()
        tex.fillRect(this.x, this.y, this.w, this.h)
        tex.closePath()
        return tex
    }

    loop() {
        this.y += this.v
        if (this.y > this.ctx.canvas.height) this.setup()

        this.ctx.drawImage(this.tex.canvas, this.x, this.y, this.w, this.h)

        super.loop()
    }

}