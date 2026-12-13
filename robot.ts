/**
 * ロボくん — ステージ式プログラミング学習用のブロック
 *
 * マップの記号:
 *   # = かべ   . = ゆか   S = スタート   G = ゴール   (スペース) = 何もない
 */

/** ロボくんから 見た 向き */
enum RobotSide {
    //% block="まえ"
    Front = 0,
    //% block="みぎ"
    Right = 1,
    //% block="ひだり"
    Left = 3
}

//% color="#ff8c1a" icon="" block="ロボット" weight=100
namespace robot {
    const CELL = 16
    const TOP = 16 // 上の HUD の高さ

    // 向き: 0=うえ 1=みぎ 2=した 3=ひだり
    const DX = [0, 1, 0, -1]
    const DY = [-1, 0, 1, 0]

    /** めいろ 1つぶん: マップ, 最初の向き, おてほんの うごき数 */
    class Maze {
        constructor(public map: string[], public dir: number, public best: number) { }
    }

    /**
     * ステージ: めいろが 1つ なら ふつうの ステージ。
     * 2つ いじょう なら、おなじ プログラムで ぜんぶの めいろを じゅんばんに とく。
     */
    class Stage {
        constructor(public name: string, public mazes: Maze[]) { }
    }

    function one(name: string, map: string[], dir: number, best: number): Stage {
        return new Stage(name, [new Maze(map, dir, best)])
    }

    const STAGES: Stage[] = [
        // ---- ステージ1 じゅんばん ----
        one("1-1", [
            "######",
            "#S..G#",
            "######"
        ], 1, 3),
        one("1-2", [
            "#########",
            "#S.....G#",
            "#########"
        ], 1, 6),
        one("1-3", [
            "#####",
            "#S..#",
            "###.#",
            "###.#",
            "###G#",
            "#####"
        ], 1, 6),
        one("1-4", [
            "#######",
            "###..G#",
            "###.###",
            "#S..###",
            "#######"
        ], 1, 8),
        one("1-5", [
            "#########",
            "#S....#G#",
            "##.##.#.#",
            "#####.#.#",
            "#####...#",
            "#########"
        ], 1, 15),
        // ---- ステージ2 くりかえし ----
        one("2-1", [
            "##########",
            "#S......G#",
            "##########"
        ], 1, 7),
        one("2-2", [
            "#######",
            "#S.####",
            "##..###",
            "###..##",
            "####.G#",
            "#######"
        ], 1, 13),
        one("2-3", [
            "#########",
            "#S......#",
            "#######.#",
            "#######.#",
            "#######G#",
            "#########"
        ], 1, 10),
        one("2-4", [
            "######",
            "#S...#",
            "####.#",
            "####.#",
            "#G...#",
            "######"
        ], 1, 11),
        one("2-5", [
            "##########",
            "#S..######",
            "###...####",
            "#####...##",
            "#######.G#",
            "##########"
        ], 1, 16),
        // ---- ステージ3 もし（1つの プログラムで 3つの めいろ）----
        new Stage("3-1", [
            new Maze([
                "#######",
                "#S...G#",
                "#######"
            ], 1, 4),
            new Maze([
                "##########",
                "#S......G#",
                "##########"
            ], 1, 7),
            new Maze([
                "#####",
                "#S.G#",
                "#####"
            ], 1, 2)
        ]),
        new Stage("3-2", [
            new Maze([
                "######",
                "#S..##",
                "###.##",
                "###G##",
                "######"
            ], 1, 5),
            new Maze([
                "#########",
                "#S.....##",
                "######.##",
                "######.##",
                "######G##",
                "#########"
            ], 1, 9),
            new Maze([
                "######",
                "#S...#",
                "####.#",
                "#G...#",
                "######"
            ], 1, 10)
        ]),
        new Stage("3-3", [
            new Maze([
                "######",
                "###G##",
                "###.##",
                "#S..##",
                "######"
            ], 1, 5),
            new Maze([
                "#######",
                "###..G#",
                "###.###",
                "#S..###",
                "#######"
            ], 1, 8),
            new Maze([
                "##########",
                "#S..######",
                "###.######",
                "###.....G#",
                "##########"
            ], 1, 11)
        ]),
        new Stage("3-4", [
            new Maze([
                "##########",
                "#S.....#G#",
                "######.#.#",
                "######...#",
                "##########"
            ], 1, 14),
            new Maze([
                "########",
                "#S######",
                "#.######",
                "#.....##",
                "#####G##",
                "########"
            ], 2, 9),
            new Maze([
                "##########",
                "#...#...G#",
                "#.#.#.####",
                "#S#...####",
                "##########"
            ], 0, 18)
        ]),
        // ---- ステージ4 関数（* = ほうせき。ぜんぶ ひろうと ゴールが あく）----
        one("4-1", [
            "#######",
            "#S...G#",
            "###.###",
            "###*###",
            "#######"
        ], 1, 12),
        one("4-2", [
            "#########",
            "#S.....G#",
            "##.##.###",
            "##*##*###",
            "#########"
        ], 1, 22),
        one("4-3", [
            "##########",
            "#S......G#",
            "##.#.##.##",
            "##*#*##*##",
            "##########"
        ], 1, 31),
        one("4-4", [
            "#########",
            "#S.....G#",
            "##.#.#.##",
            "##*#*#*##",
            "#########"
        ], 1, 30),
        one("4-5", [
            "##########",
            "##*###*###",
            "#S......G#",
            "###*###*##",
            "##########"
        ], 1, 31),
        // ---- ステージ5 へんすう（うずまき）----
        one("5-1", [
            "#.....G#",
            "#.######",
            "#.#S.###",
            "#.##.###",
            "#....###"
        ], 1, 19),
        one("5-2", [
            "#.....S#",
            "#.######",
            "#.#G.###",
            "#.##.###",
            "#....###"
        ], 3, 19),
        one("5-3", [
            "#......G#",
            "#.#######",
            "#.#S..###",
            "#.###.###",
            "#.....###"
        ], 1, 22)
    ]

    let stage: Stage = STAGES[0]
    let maze: Maze = stage.mazes[0]
    let mazeNo = 0
    let rx = 0
    let ry = 0
    let dir = 1
    let ox = 0
    let oy = 0
    let steps = 0          // ぜんぶの めいろで うごいた 回数
    let mazeStart = 0      // この めいろを はじめた ときの steps
    let finished = false   // この めいろは おわった（ゴール または しっぱい）
    let reached = false    // ゴールに ついた
    let failed = false     // かべに ぶつかった など
    let runHandler: () => void = null
    let bot: Sprite = null
    let hudSprite: Sprite = null
    let botImages: Image[] = []
    let hud: Image = null
    // ほうせき（マップの *）。ぜんぶ ひろうと ゴールの かぎが あく
    let gems: Sprite[] = []
    let gemX: number[] = []
    let gemY: number[] = []
    let gemsLeft = 0
    let lock: Sprite = null

    // ---------- ステージの準備 (かくしコード用) ----------

    /**
     * ステージを えらぶ (チュートリアルの かくしコードで つかう)
     * 1〜5 は ステージ1、21 なら「2-1」、34 なら「3-4」
     */
    //% blockHidden=true
    export function setStage(no: number) {
        if (no >= 11) {
            const name = Math.idiv(no, 10) + "-" + (no % 10)
            for (const s of STAGES) if (s.name == name) stage = s
        } else if (no >= 1 && no <= STAGES.length) {
            stage = STAGES[no - 1]
        }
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
        if (blocked(nx, ny)) {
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
        pickGem()
        // ゴールは ほうせきを ぜんぶ ひろうまで あかない（とおりすぎる だけ）
        if (cellAt(rx, ry) == "G" && gemsLeft == 0) {
            reached = true
            finished = true
        } else pause(80)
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

    /**
     * ゴールに つくまで、中の ブロックを なんども くりかえす
     */
    //% blockId=robot_until_goal block="ゴールに つくまで くりかえす"
    //% handlerStatement=1
    //% weight=60
    export function untilGoal(handler: () => void) {
        let idle = 0
        while (!finished) {
            const before = steps
            handler()
            if (finished) break
            // うごかないまま くりかえしていたら とめる（シミュレーターが かたまらないように）
            if (steps == before) {
                idle++
                if (idle >= 20) {
                    fail("ロボくんが\nうごかないよ")
                    break
                }
            } else idle = 0
            // ぐるぐる まわって いたら とめる（おてほんの 2ばい + 10）
            if (steps - mazeStart > maze.best * 2 + 10) {
                fail("うごきが\n多すぎるよ")
                break
            }
            pause(1)
        }
    }

    /**
     * ロボくんから 見て、その 向きの となりが かべなら「真」
     */
    //% blockId=robot_is_wall block="%side|が かべ"
    //% weight=50
    export function isWall(side: RobotSide): boolean {
        const d = (dir + side) % 4
        return blocked(rx + DX[d], ry + DY[d])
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

    // いまの マスに ほうせきが あれば ひろう
    function pickGem() {
        for (let i = 0; i < gems.length; i++) {
            if (gems[i] && gemX[i] == rx && gemY[i] == ry) {
                gems[i].destroy(effects.halo, 300)
                gems[i] = null
                gemsLeft--
                music.baDing.play()
                drawHud()
                if (gemsLeft == 0 && lock) {
                    // ゴールの かぎが あく
                    lock.destroy(effects.fire, 300)
                    lock = null
                    music.magicWand.play()
                }
            }
        }
    }

    const GEM = [
        "....6....",
        "...696...",
        "..69196..",
        ".6991996.",
        "699999996",
        ".6999996.",
        "..69996..",
        "...696...",
        "....6...."
    ]

    const LOCK = [
        "..bbbb..",
        ".b....b.",
        ".b....b.",
        "ffffffff",
        "f555555f",
        "f55ff55f",
        "f55ff55f",
        "f555555f",
        "ffffffff"
    ]

    function picture(rows: string[]): Image {
        const im = image.create(rows[0].length, rows.length)
        for (let y = 0; y < rows.length; y++)
            for (let x = 0; x < rows[y].length; x++) {
                const c = rows[y].charAt(x)
                if (c != ".") im.setPixel(x, y, "0123456789abcdef".indexOf(c))
            }
        return im
    }

    // ほうせきと、ゴールの かぎを おく
    function placeGems() {
        for (const g of gems) if (g) g.destroy()
        if (lock) lock.destroy()
        gems = []
        gemX = []
        gemY = []
        lock = null
        let gx = 0
        let gy = 0
        for (let y = 0; y < maze.map.length; y++) {
            for (let x = 0; x < maze.map[y].length; x++) {
                const c = cellAt(x, y)
                if (c == "*") {
                    const g = sprites.create(picture(GEM), SpriteKind.Food)
                    g.setPosition(ox + x * CELL + CELL / 2, oy + y * CELL + CELL / 2)
                    g.z = 5
                    gems.push(g)
                    gemX.push(x)
                    gemY.push(y)
                } else if (c == "G") {
                    gx = x
                    gy = y
                }
            }
        }
        gemsLeft = gems.length
        if (gemsLeft > 0) {
            lock = sprites.create(picture(LOCK), SpriteKind.Food)
            lock.setPosition(ox + gx * CELL + CELL / 2 + 3, oy + gy * CELL + CELL / 2 + 3)
            lock.z = 6
        }
    }

    function countStep() {
        steps++
        drawHud()
    }

    function cellAt(x: number, y: number): string {
        if (y < 0 || y >= maze.map.length) return " "
        const row = maze.map[y]
        if (x < 0 || x >= row.length) return " "
        return row.charAt(x)
    }

    function blocked(x: number, y: number): boolean {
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

    function totalBest(): number {
        let n = 0
        for (const m of stage.mazes) n += m.best
        return n
    }

    function starCount(): number {
        const best = totalBest()
        if (steps <= best) return 3
        if (steps <= best + 2) return 2
        return 1
    }

    function win() {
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
        let msg = stage.mazes.length > 1 ? "ぜんぶ クリア！" : "ゴール！"
        msg += " ほし " + stars + "こ"
        if (stars < 3) msg += "\nうごきを へらせるかな？"
        else msg += "\nかんぺき！"
        game.showLongText(msg, DialogLayout.Bottom)
        game.over(true)
    }

    // めいろを 1つ クリアした ときの おいわい（つぎの めいろへ すすむ）
    function mazeCleared() {
        music.baDing.play()
        bot.startEffect(effects.hearts, 600)
        const text = "めいろ " + (mazeNo + 1) + " クリア！"
        const jp = image.getFontForText(text)
        const img = image.create(160, jp.charHeight + 8)
        img.fill(15)
        img.drawRect(0, 0, 160, img.height, 5)
        img.print(text, Math.idiv(160 - text.length * jp.charWidth, 2), 4, 5, jp)
        const banner = sprites.create(img, SpriteKind.Food)
        banner.setPosition(80, 64)
        banner.z = 300
        pause(1500)
        banner.destroy()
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
        failed = true
        pause(400)
        if (stage.mazes.length > 1) reason = "めいろ " + (mazeNo + 1) + " で\n" + reason
        notice(reason, 2)
        // おなじ プログラムを くりかえし うごかしても いみが ないので、ここで とまる。
        // ブロックを かえると シミュレーターが じどうで さいしょから うごく。
    }

    // がめんの 下に 小さな おしらせを 出して、すこし したら けす。
    // めいろを 見ながら ブロックを なおせるように、ボタンで とじる ウィンドウは つかわない。
    function notice(text: string, border: number) {
        const lines = text.split("\n")
        const jp = image.getFontForText(text)
        const lh = jp.charHeight + 2
        let w = 0
        for (const l of lines) w = Math.max(w, l.length * jp.charWidth)
        const img = image.create(Math.min(160, w + 12), lines.length * lh + 6)
        img.fill(15)
        img.drawRect(0, 0, img.width, img.height, border)
        for (let i = 0; i < lines.length; i++)
            img.print(lines[i], Math.idiv(img.width - lines[i].length * jp.charWidth, 2), 4 + i * lh, 1, jp)
        const s = sprites.create(img, SpriteKind.Food)
        s.setPosition(80, 120 - Math.idiv(img.height, 2) - 2)
        s.z = 300
        pause(2500)
        s.destroy()
    }

    function drawHud() {
        hud.fill(12)
        // 日本語と 数字は べつの フォントで かく (まざると ずれるため)
        const jp = image.getFontForText("ステージ")
        hud.print("ステージ", 3, 2, 1, jp)
        hud.print(stage.name, 54, 5, 1, image.font8)
        // めいろが いくつも ある ときは、いま どれか を □ で しめす
        const n = stage.mazes.length
        if (n > 1) {
            for (let i = 0; i < n; i++) {
                const x = 76 + i * 7
                if (i < mazeNo) hud.fillRect(x, 5, 5, 6, 5)
                else hud.drawRect(x, 5, 5, 6, i == mazeNo ? 1 : 11)
            }
        } else if (gems.length > 0) {
            // のこりの ほうせきの かず
            hud.drawTransparentImage(picture(GEM), 74, 3)
            hud.print("" + gemsLeft, 85, 5, 9, image.font8)
        }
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
        const h = maze.map.length
        let w = 0
        for (const row of maze.map) w = Math.max(w, row.length)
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
        if (!hudSprite) {
            hud = image.create(160, TOP)
            hudSprite = sprites.create(hud, SpriteKind.Food)
            hudSprite.setPosition(80, TOP / 2)
            hudSprite.z = 100
        }
    }

    // めいろ を 1つ じゅんび する
    function setupMaze(no: number) {
        mazeNo = no
        maze = stage.mazes[no]
        if (bot) bot.destroy()
        drawStage()
        dir = maze.dir
        bot = sprites.create(botImages[dir], SpriteKind.Player)
        bot.setPosition(ox + rx * CELL + CELL / 2, oy + ry * CELL + CELL / 2)
        bot.z = 10
        placeGems()
        finished = false
        reached = false
        mazeStart = steps
        drawHud()
    }

    function start() {
        buildRobotImages()
        steps = 0
        setupMaze(0)
        pause(800)
        if (!runHandler) {
            notice("「ロボットを うごかす」\nブロックを つかってね", 5)
            return
        }
        for (let i = 0; i < stage.mazes.length; i++) {
            if (i > 0) {
                setupMaze(i)
                pause(600)
            }
            runHandler()
            if (failed) return
            if (!reached) {
                if (steps == 0) {
                    // まだ ブロックが 入っていない ときは しからない
                    notice("ブロックを 入れて\nうごかそう！", 5)
                    return
                }
                if (gemsLeft > 0) fail("ほうせきが\nあと " + gemsLeft + "こ\nのこってるよ")
                else fail("ゴールまで\nとどかなかった")
                return
            }
            if (i < stage.mazes.length - 1) mazeCleared()
        }
        win()
    }

    // main.ts の コードが ぜんぶ よまれてから スタートする
    control.runInParallel(start)
}
