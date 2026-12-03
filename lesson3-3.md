# ステージ3-3 みぎ？ ひだり？

### @explicitHints true

## ひだりに まがる みち @showdialog

こんどの めいろには、**ひだりに まがる かど** も あるよ。

3-2 の プログラムだと、どう なるかな？

## 3-2 の プログラム

まずは 3-2 と おなじ プログラムを つくって、▶ で うごかしてみよう。

```blocks
robot.onRun(function () {
    robot.untilGoal(function () {
        if (robot.isWall(RobotSide.Front)) {
            robot.turnRight()
        } else {
            robot.forward()
        }
    })
})
```

## どうだった？ @showdialog

ひだりに まがる かどで、ロボくんが **みぎを むいて しまって** まよって いたね。

かべに ついた とき、**みぎが かべか どうか** も しらべれば、どっちに まがるか きめられるよ。

## もしの 中に もし

``||robot:みぎを むく||`` を はずして、かわりに もう 1つ ``||logic:もし なら でなければ||`` を 入れよう。

あたらしい ``||logic:もし||`` には ``||robot:まえ が かべ||`` を はめこんで、▼ を おして **みぎ** に かえよう。

```blocks
robot.onRun(function () {
    robot.untilGoal(function () {
        if (robot.isWall(RobotSide.Front)) {
            if (robot.isWall(RobotSide.Right)) {
            } else {
            }
        } else {
            robot.forward()
        }
    })
})
```

## どっちに まがる？

**みぎも かべ** なら、ひだりに まがるしか ないね。``||logic:もし||`` の 中に ``||robot:ひだりを むく||``。

みぎが かべじゃ ないなら、``||logic:でなければ||`` の 中に ``||robot:みぎを むく||`` を 入れよう。

```blocks
robot.onRun(function () {
    robot.untilGoal(function () {
        if (robot.isWall(RobotSide.Front)) {
            if (robot.isWall(RobotSide.Right)) {
                robot.turnLeft()
            } else {
                robot.turnRight()
            }
        } else {
            robot.forward()
        }
    })
})
```

~hint うまく いかない ときは

1. いちばん 外の ``||logic:もし||`` は **まえ**、中の ``||logic:もし||`` は **みぎ** に なって いるかな？
2. ``||robot:まえに すすむ||`` は、外の ``||logic:でなければ||`` の 中に あるかな？

hint~

## できたね！ @showdialog

「まえが かべ？」→「みぎも かべ？」と、**じゅんばんに しらべて きめる** ことが できたね。

この プログラムが あれば、わかれみちの ない めいろなら どんな めいろでも ゴールできるよ。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(33)
```
