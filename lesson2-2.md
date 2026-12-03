# ステージ2-2 かいだん

### @explicitHints true

## かいだんの みち @showdialog

こんどの みちは **かいだん** みたいに ギザギザ だよ。

よく 見ると、**おなじ かたち** が なんども 出てくるね。

## 1だん だけ おりる

まずは かいだんを **1だん** だけ おりよう。

``||robot:まえに すすむ||`` → ``||robot:みぎを むく||`` → ``||robot:まえに すすむ||`` → ``||robot:ひだりを むく||`` の じゅんに ならべて、▶ で うごかしてみよう。

```blocks
robot.onRun(function () {
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.turnLeft()
})
```

## 1だん おりたら どうなった？ @showdialog

ロボくんは 1だん おりて、また **みぎを むいて** いるね。

さいしょと おなじ むき だから、**おなじ 4つの うごき** を くりかえせば、つぎの だんも おりられるよ。

## まとめて くりかえす

``||loops:くりかえし 4 回||`` を ``||robot:ロボットを うごかす||`` の 中に 入れて、さっきの **4つの ブロックを ぜんぶ** その 中に 入れよう。

ブロックの いちばん 上を つかんで ドラッグすると、下の ブロックも いっしょに うごくよ。

```blocks
robot.onRun(function () {
    for (let index = 0; index < 4; index++) {
        robot.forward()
        robot.turnRight()
        robot.forward()
        robot.turnLeft()
    }
})
```

~hint とちゅうで とまったら？

ゴールに ついたら、のこりの ブロックは うごかないよ。だから **4回** で だいじょうぶ。

hint~

## できたね！ @showdialog

くりかえしの 中には、**いくつでも** ブロックを 入れられるんだ。

「おなじ かたちが ないかな？」と さがすのが、くりかえしを つかう コツ だよ。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(22)
```
