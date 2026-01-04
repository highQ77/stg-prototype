import { XSprite } from "./XSprite.js"

export class XEnemy extends XSprite {

    hp = 10

    constructor(ctx, x, y) {
        super(ctx)
        this.tex = this.texture()
        this.x = x
        this.y = y
    }

    texture() {
        let tex = document.createElement('canvas').getContext('2d')
        tex.canvas.width = 60
        tex.canvas.height = 60
        tex.lineWidth = 1
        tex.beginPath()
        tex.strokeStyle = '#FFFFFF99 '
        tex.ellipse(30, 30, 20, 20, 0, 0, Math.PI * 2)
        tex.fill()
        tex.stroke()
        tex.closePath()
        return tex
    }

    loop() {
        if (this.hp <= 0) {
            this.destroy()
            return
        }
        this.y += 10
        this.ctx.drawImage(this.tex.canvas, this.x, this.y)
        super.loop()
    }

    destroy() {
        this.ctx = null
    }
}