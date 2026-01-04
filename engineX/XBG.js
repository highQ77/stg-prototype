export class XBG {

    appCtx
    bgTex
    bgOffsetY = 0
    static bgTex

    constructor(appCtx, img) {
        let bgTex = document.createElement('canvas').getContext('2d')
        bgTex.canvas.width = appCtx.canvas.width
        bgTex.canvas.height = appCtx.canvas.height
        bgTex.fillStyle = '#000000ff'
        bgTex.fillRect(0, 0, appCtx.canvas.width, appCtx.canvas.height)
        bgTex.globalAlpha = .17
        bgTex.drawImage(img, 0, 0, appCtx.canvas.width, appCtx.canvas.height)
        bgTex.globalAlpha = 1
        this.appCtx = appCtx
        this.bgTex = bgTex
        XBG.bgTex = bgTex
    }

    loop() {
        this.appCtx.globalAlpha = .43
        if (this.bgOffsetY > this.appCtx.canvas.height) this.bgOffsetY = 0
        this.appCtx.drawImage(this.bgTex.canvas, 0, this.bgOffsetY - this.appCtx.canvas.height, this.appCtx.canvas.width, this.appCtx.canvas.height)
        this.appCtx.drawImage(this.bgTex.canvas, 0, this.bgOffsetY, this.appCtx.canvas.width, this.appCtx.canvas.height)
        this.appCtx.globalAlpha = 1
        this.bgOffsetY += 5
    }

}