/**
 * ロボくん — ステージ式プログラミング学習用のブロック
 *
 * マップの記号:
 *   # = かべ   . = ゆか   S = スタート   G = ゴール   (スペース) = 何もない
 */
//% color="#ff8c1a" icon="" block="ロボット" weight=100
namespace robot {
    const CELL = 16
    const TOP = 16 // 上の HUD の高さ

    // 向き: 0=うえ 1=みぎ 2=した 3=ひだり
    const DX = [0, 1, 0, -1]
    const DY = [-1, 0, 1, 0]

    class Stage {
        constructor(public name: string, public map: string[], public dir: number, public best: number) { }
    }

    const STAGES: Stage[] = [
        new Stage("1-1", [
            "######",
            "#S..G#",
            "######"
        ], 1, 3),
        new Stage("1-2", [
            "#########",
            "#S.....G#",
            "#########"
        ], 1, 6),
        new Stage("1-3", [
            "#####",
            "#S..#",
            "###.#",
            "###.#",
            "###G#",
            "#####"
        ], 1, 6),
        new Stage("1-4", [
            "#######",
            "###..G#",
            "###.###",
            "#S..###",
            "#######"
        ], 1, 8),
        new Stage("1-5", [
            "#########",
            "#S....#G#",
            "##.##.#.#",
            "#####.#.#",
            "#####...#",
            "#########"
        ], 1, 15)
    ]

    let stage: Stage = STAGES[0]
    let rx = 0
    let ry = 0
    let dir = 1
    let ox = 0
    let oy = 0
    let steps = 0
    let finished = false
    let runHandler: () => void = null
    let bot: Sprite = null
    let botImages: Image[] = []
    let hud: Image = null

    // ---------- ステージの準備 (かくしコード用) ----------

    /**
     * ステージを えらぶ (チュートリアルの かくしコードで つかう)
     */
    //% blockHidden=true
    export function setStage(no: number) {
        if (no >= 1 && no <= STAGES.length) stage = STAGES[no - 1]
    }

    // ---------- 子どもが つかう ブロック ----------

    /**
     * ▶ をおすと この中の ブロックが 上から じゅんばんに うごく
     */
    //% blockId=robot_on_run block="ロボットを うごかす"
    //% weight=100
    export function onRun(handler: () => void) {
        runHandler = handler
    }

    /**
     * ロボくんが 1マス まえに すすむ
     */
    //% blockId=robot_forward block="まえに すすむ"
    //% weight=90
    export function forward() {
        if (finished) return
        countStep()
        const nx = rx + DX[dir]
        const ny = ry + DY[dir]
        if (isWall(nx, ny)) {
            bump()
            fail("かべに\nぶつかった！")
            return
        }
        // 1マスぶん なめらかに うごく
        for (let i = 1; i <= 8; i++) {
            bot.x += DX[dir] * 2
            bot.y += DY[dir] * 2
            pause(35)
        }
        rx = nx
        ry = ny
        music.footstep.play()
        if (cellAt(rx, ry) == "G") win()
        else pause(80)
    }

    /**
     * ロボくんが その場で みぎを むく
     */
    //% blockId=robot_turn_right block="みぎを むく"
    //% weight=80
    export function turnRight() {
        turn(1)
    }

    /**
     * ロボくんが その場で ひだりを むく
     */
    //% blockId=robot_turn_left block="ひだりを むく"
    //% weight=70
    export function turnLeft() {
        turn(3)
    }

    // ---------- ここから下は 中のしくみ ----------

    function turn(delta: number) {
        if (finished) return
        countStep()
        pause(100)
        dir = (dir + delta) % 4
        bot.setImage(botImages[dir])
        music.knock.play()
        pause(250)
    }

    function countStep() {
        steps++
        drawHud()
    }

    function cellAt(x: number, y: number): string {
        if (y < 0 || y >= stage.map.length) return " "
        const row = stage.map[y]
        if (x < 0 || x >= row.length) return " "
        return row.charAt(x)
    }

    function isWall(x: number, y: number): boolean {
        const c = cellAt(x, y)
        return c == "#" || c == " "
    }

    function bump() {
        for (let i = 0; i < 2; i++) {
            bot.x += DX[dir] * 3
            bot.y += DY[dir] * 3
            pause(60)
            bot.x -= DX[dir] * 3
            bot.y -= DY[dir] * 3
            pause(60)
        }
        scene.cameraShake(3, 300)
        music.thump.play()
    }

    function starCount(): number {
        if (steps <= stage.best) return 3
        if (steps <= stage.best + 2) return 2
        return 1
    }

    function win() {
        finished = true
        const stars = starCount()
        music.powerUp.play()
        effects.confetti.startScreenEffect(1500)
        bot.startEffect(effects.hearts, 800)
        pause(900)
        // ほしを 1つずつ 出す
        for (let i = 0; i < 3; i++) {
            const s = sprites.create(starImage(i < stars), SpriteKind.Food)
            s.setPosition(50 + i * 30, 44)
            s.scale = 2
            s.z = 200
            if (i < stars) music.baDing.play()
            pause(300)
        }
        let msg = "ゴール！ ほし " + stars + "こ"
        if (stars < 3) msg += "\nうごきを へらせるかな？"
        else msg += "\nかんぺき！"
        game.showLongText(msg, DialogLayout.Bottom)
        game.over(true)
    }

    const STAR = [
        ".....#.....",
        "....###....",
        "....###....",
        "###########",
        ".#########.",
        "..#######..",
        "...#####...",
        "..###.###..",
        "..##...##..",
        ".##.....##.",
        ".#.......#."
    ]

    function starImage(on: boolean): Image {
        const im = image.create(11, 11)
        for (let y = 0; y < 11; y++)
            for (let x = 0; x < 11; x++)
                if (STAR[y].charAt(x) == "#") im.setPixel(x, y, on ? 5 : 11)
        return im
    }

    function fail(reason: string) {
        finished = true
        pause(400)
        game.showLongText(reason + "\nなおして\nもういちど！", DialogLayout.Center)
        // おなじ プログラムを くりかえし うごかしても いみが ないので、ここで とまる。
        // ブロックを かえると シミュレーターが じどうで さいしょから うごく。
    }

    function drawHud() {
        hud.fill(12)
        // 日本語と 数字は べつの フォントで かく (まざると ずれるため)
        const jp = image.getFontForText("ステージ")
        hud.print("ステージ", 3, 2, 1, jp)
        hud.print(stage.name, 54, 5, 1, image.font8)
        hud.print("うごき", 100, 2, 5, jp)
        hud.print("" + steps, 140, 5, 5, image.font8)
    }

    function buildRobotImages() {
        // みぎむき を もとにして、まわして 4方向を つくる
        const right = image.create(16, 16)
        right.fillRect(3, 1, 9, 2, 15)   // タイヤ
        right.fillRect(3, 13, 9, 2, 15)
        right.fillRect(2, 3, 11, 10, 8)  // からだ
        right.drawRect(2, 3, 11, 10, 6)
        right.fillRect(8, 5, 3, 2, 1)    // め
        right.fillRect(8, 9, 3, 2, 1)
        right.setPixel(10, 5, 15)
        right.setPixel(10, 10, 15)
        right.fillRect(13, 6, 1, 4, 5)   // むきを しめす やじるし
        right.fillRect(14, 7, 1, 2, 5)
        const down = rotate(right)
        const left = rotate(down)
        const up = rotate(left)
        botImages = [up, right, down, left]
    }

    // 右まわりに 90ど まわす
    function rotate(src: Image): Image {
        const out = image.create(16, 16)
        for (let y = 0; y < 16; y++)
            for (let x = 0; x < 16; x++)
                out.setPixel(15 - y, x, src.getPixel(x, y))
        return out
    }

    function drawStage() {
        const bg = image.create(160, 120)
        bg.fill(9)
        const h = stage.map.length
        let w = 0
        for (const row of stage.map) w = Math.max(w, row.length)
        ox = Math.idiv(160 - w * CELL, 2)
        oy = TOP + Math.idiv(120 - TOP - h * CELL, 2)
        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                const c = cellAt(x, y)
                const px = ox + x * CELL
                const py = oy + y * CELL
                if (c == "#") {
                    bg.fillRect(px, py, CELL, CELL, 14)
                    bg.fillRect(px, py, CELL, 3, 4)
                    bg.drawRect(px, py, CELL, CELL, 15)
                } else if (c != " ") {
                    bg.fillRect(px, py, CELL, CELL, (x + y) % 2 == 0 ? 1 : 13)
                    if (c == "S") {
                        rx = x
                        ry = y
                    }
                    if (c == "G") {
                        bg.fillRect(px + 1, py + 1, CELL - 2, CELL - 2, 7)
                        bg.drawLine(px + 4, py + 2, px + 4, py + 13, 15) // はたの ぼう
                        bg.fillRect(px + 5, py + 2, 7, 5, 2)             // はた
                    }
                }
            }
        }
        scene.setBackgroundImage(bg)
        hud = image.create(160, TOP)
        const hudSprite = sprites.create(hud, SpriteKind.Food)
        hudSprite.setPosition(80, TOP / 2)
        hudSprite.z = 100
    }

    function start() {
        buildRobotImages()
        drawStage()
        dir = stage.dir
        bot = sprites.create(botImages[dir], SpriteKind.Player)
        bot.setPosition(ox + rx * CELL + CELL / 2, oy + ry * CELL + CELL / 2)
        bot.z = 10
        steps = 0
        drawHud()
        pause(800)
        if (!runHandler) {
            game.showLongText("「ロボットを\nうごかす」\nブロックを\nつかってね", DialogLayout.Center)
            return
        }
        runHandler()
        if (finished) return
        if (steps == 0) {
            // まだ ブロックが 入っていない ときは しからない
            game.showLongText("ブロックを\n入れて\nうごかそう！", DialogLayout.Center)
            return
        }
        fail("ゴールまで\nとどかなかった")
    }

    // main.ts の コードが ぜんぶ よまれてから スタートする
    control.runInParallel(start)
}
