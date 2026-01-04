
export class XSprite {
    /** x position */
    x = 0
    /** y position */
    y = 0
    /** width */
    w = 10
    /** height */
    h = 10
    /** move speed */
    v = 10
    /** rotation angle */
    a = 0
    /** opacity */
    o = 1
    /** canvas context */
    ctx = null
    /** initialize */
    setup() { }
    /** texture design */
    texture() { }
    /** texture context */
    tex = null
    /** drawing loop */
    loop() {
        this.children.forEach(c => c.loop())
    }
    /** construct */
    constructor(ctx) {
        this.ctx = ctx
    }
    /** end life */
    die() {
        this.ctx = null
    }
    /** check end life */
    isDie() {
        return !this.ctx
    }
    /** parent node */
    parent = null
    /** children list */
    children = []
    /** calculate children count */
    get numChildren() {
        return this.children.length
    }
    /** add child at the end of children list element */
    push(...nodes) {
        this.children.push(...nodes)
        nodes.forEach(n => n.parent = this)
        return this.numChildren
    }
    /** add child with specify index in children list */
    addChildAt(node, index) {
        node.parent = this
        return this.children.splice(index, 0, node)
    }
    /** pop child */
    pop() {
        let p = this.children.pop()
        p.parent = null
        return p
    }
    /** add a child at first index in children list */
    unshift(node) {
        node.parent = this
        this.children.unshift(node)
        return this.numChildren
    }
    /** shift a child at first index in children list */
    shift() {
        let s = this.children.shift()
        s.parent = null
        return s
    }
    /** remove child with specify index in children list */
    removeAt(index) {
        let result = this.children.splice(index, 1)
        let n = result.length ? result[0] : null
        n && (n.parent = null)
        return n
    }
    /** remove with specify child in children list */
    removeChild(node) {
        let index = this.children.findIndex(c => c == node)
        return this.removeAt(index)
    }
    /** remove all children */
    removeAllChildren() {
        this.children.forEach(c => {
            c.die()
            c.parent = null
        })
        this.children.length = 0
    }
}