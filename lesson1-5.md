# ステージ1-5 チャレンジ！ めいろ

### @explicitHints true

## チャレンジ！ @showdialog

ステージ1 さいごの もんだいだよ。

こんどは ヒントなしで、じぶんの ちからで めいろを ぬけよう！

ほしを **3こ** とれるかな？

## めいろを ぬけよう

``||robot:まえに すすむ||`` ``||robot:みぎを むく||`` ``||robot:ひだりを むく||`` を つかって、ロボくんを ゴールまで つれていこう。

~hint こまったら

1. まずは さいしょの かどまで なんマス あるか かぞえよう
2. かどに ついたら、ロボくんから 見て どっちに まがるか かんがえよう
3. ▶ で うごかして、ちがったら そこから なおそう

hint~

```ghost
robot.onRun(function () {
    robot.forward()
    robot.turnRight()
    robot.turnLeft()
})
```

```blocks
robot.onRun(function () {
    robot.forward()
    robot.forward()
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.forward()
    robot.forward()
    robot.turnLeft()
    robot.forward()
    robot.forward()
    robot.turnLeft()
    robot.forward()
    robot.forward()
    robot.forward()
})
```

## ステージ1 クリア！ @showdialog

おめでとう！ きみは **「じゅんばん」** の マスターだ！

ステージ2では、おなじ ことを なんども させる **「くりかえし」** を おぼえるよ。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(5)
```
