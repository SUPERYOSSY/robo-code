# ステージ3-2 もし まえが かべなら

### @explicitHints true

## まがる ばしょが ちがう @showdialog

こんどの 3つの めいろは、**まがる ばしょが ぜんぶ ちがう** よ。

ロボくんに **まえを 見て、じぶんで きめて もらおう**。

## ゴールに つくまで

``||robot:ゴールに つくまで くりかえす||`` を ``||robot:ロボットを うごかす||`` の 中に 入れよう。

```blocks
robot.onRun(function () {
    robot.untilGoal(function () {
    })
})
```

## もし 〜 なら

``||logic:もし なら でなければ||`` を ``||robot:ゴールに つくまで くりかえす||`` の 中に 入れよう。

``||logic:もし||`` の よこの あなには、``||robot:まえ が かべ||`` を はめこもう。

```blocks
robot.onRun(function () {
    robot.untilGoal(function () {
        if (robot.isWall(RobotSide.Front)) {
        } else {
        }
    })
})
```

## かべなら まがる、ちがえば すすむ

**まえが かべ** の ときは まがりたいから、``||logic:もし||`` の 中に ``||robot:みぎを むく||``。

かべじゃない ときは すすみたいから、``||logic:でなければ||`` の 中に ``||robot:まえに すすむ||`` を 入れよう。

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

## できたね！ @showdialog

``||logic:もし||`` を つかうと、ロボくんが **まわりを 見て、じぶんで きめて** うごけるんだ。

これで、まがる ばしょが ちがっても だいじょうぶ！

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(32)
```
