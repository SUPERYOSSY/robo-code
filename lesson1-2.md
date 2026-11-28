# ステージ1-2 ながい ろうか

### @explicitHints true

## こんどは とおいぞ @showdialog

こんどの ゴールは とおくに あるよ。

ロボくんは なんマス すすめば いいかな？ がめんで マスを かぞえてみよう。

## まずは 1マス

``||robot:ロボットを うごかす||`` の 中に ``||robot:まえに すすむ||`` を 入れよう。

```blocks
robot.onRun(function () {
    robot.forward()
})
```

## ゴールまで すすもう

ゴールまでは **6マス**。``||robot:まえに すすむ||`` を ぜんぶで 6こ ならべよう。

~hint らくに ふやす ほうほう

ブロックの 上で **みぎクリック** して 「ふくせいする（複製する）」を えらぶと、おなじ ブロックが もう 1こ できるよ。

hint~

```blocks
robot.onRun(function () {
    robot.forward()
    robot.forward()
    robot.forward()
    robot.forward()
    robot.forward()
    robot.forward()
})
```

## たいへんだった？ @showdialog

おなじ ブロックを 6こも ならべるのは ちょっと たいへんだったね。

じつは **「くりかえし」** を つかうと、もっと らくに かけるんだ。それは ステージ2で おぼえよう！

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(2)
```
