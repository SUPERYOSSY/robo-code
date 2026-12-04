# ステージ4-1 ほうせきを ひろおう

### @explicitHints true

## ステージ4 関数 @showdialog

ステージ4の めいろには、**ほうせき** が おちているよ。

ゴールには **かぎ** が かかっていて、ほうせきを **ぜんぶ ひろう** まで あかないんだ。がめんの 上に、のこりの かずが 出ているよ。

## ほうせきまで いく

ほうせきは、とちゅうの **いきどまり** に あるね。

まえに 2マス すすんで、みぎを むいて、2マス すすもう。ほうせきの マスに のると ひろえるよ。

```blocks
robot.onRun(function () {
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.forward()
})
```

## うしろを むいて もどる

いきどまりから もどるには、**うしろ** を むかないと いけないね。

``||robot:みぎを むく||`` を **2かい** つづけると、うしろを むけるよ。

もどったら みぎを むいて、ゴールまで すすもう。

```blocks
robot.onRun(function () {
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.turnRight()
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.forward()
})
```

~hint もどった あと どっちを むく？

もどって きた とき、ロボくんは **うえ** を むいているよ。ゴールは みぎだから、``||robot:みぎを むく||`` だね。

hint~

## できたね！ @showdialog

``||robot:みぎを むく||`` を 2かい で、うしろを むけたね。

つぎは、この 「うしろを むく」 に **なまえを つけて** みよう。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(41)
```
