import { XBG } from "./engineX/XBG.js"
import { XEnemy } from "./engineX/XEnemy.js"
import { XPlayer } from "./engineX/XPlayer.js"
import { XStarLines } from "./engineX/XStarLines.js"

(async _ => {

    let app = document.getElementById('gameApp')
    let bgImg = await loadImage('assets/bg.png')

    if (app instanceof HTMLCanvasElement) {
        let appCtx = app.getContext('2d')
        let bg = new XBG(appCtx, bgImg)
        let player = new XPlayer(appCtx)
        let enemy = Array(100).fill(0).map((i, idx) => new XEnemy(appCtx, appCtx.canvas.width * Math.random() - 30, -idx * 100))
        let lines = Array(20).fill(0).map(i => new XStarLines(appCtx))
        let loop = () => {
            bg.loop()
            lines.forEach(l => l.loop())
            player.loop(enemy)
            enemy.forEach(e => e.loop())
            requestAnimationFrame(loop)
        }
        requestAnimationFrame(loop)
    }

})()

function loadImage(url) {
    return new Promise(resolve => {
        let img = new Image
        img.onload = () => {
            resolve(img)
        }
        img.src = url
    })
}