# ステージ3-4 チャレンジ！ ふしぎな めいろ

### @explicitHints true

## チャレンジ！ @showdialog

ステージ3 さいごの もんだいだよ。

こんどの 3つの めいろは、くねくね まがって いて、**ロボくんが さいしょに むいている ほうも ばらばら**。

ヒントなしで、1つの プログラムで ぜんぶ とけるかな？

## ふしぎな めいろを ぬけよう

``||robot:ゴールに つくまで くりかえす||`` ``||logic:もし なら でなければ||`` ``||robot:まえ が かべ||`` と、うごきの ブロックを つかって、3つの めいろを ぜんぶ ぬけよう。

~hint こまったら

1. ロボくんは ずっと おなじ ことを くりかえす。**1マスごとに なにを しらべれば いいか** かんがえよう
2. まえが あいて いれば すすむ。かべ だったら、みぎと ひだり どっちに まがる？
3. 3-3 で つくった プログラムを おもいだそう

hint~

```ghost
robot.onRun(function () {
    robot.untilGoal(function () {
        if (robot.isWall(RobotSide.Front)) {
            robot.turnRight()
            robot.turnLeft()
        } else {
            robot.forward()
        }
    })
})
```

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

## ステージ3 クリア！ @showdialog

おめでとう！ きみは **「もし」** の マスターだ！

「じゅんばん」「くりかえし」「もし」は、どんな プログラムにも 出てくる 3つの きほん だよ。

ステージ4では、ブロックを まとめて なまえを つける **「関数」** を おぼえるよ。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(34)
```
