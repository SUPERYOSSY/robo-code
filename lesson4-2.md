# ステージ4-2 関数を つくろう

### @explicitHints true

## なまえを つける @showdialog

こんどは ほうせきが **2つ**。うしろを むく ことが 2かい あるね。

いくつかの ブロックを **まとめて、なまえを つけた もの** を **関数（かんすう）** と いうよ。

「みぎを むく ×2」に **うしろをむく** と いう なまえを つけてみよう。

## 関数を つくる

``||functions:関数||`` の なかまに ある **「関数を作成する...」** を おそう。

なまえの ところを **うしろをむく** に かえて、**「完了」** を おしてね。

できた ``||functions:関数 うしろをむく||`` の 中に、``||robot:みぎを むく||`` を **2こ** 入れよう。

```blocks
function うしろをむく () {
    robot.turnRight()
    robot.turnRight()
}
robot.onRun(function () {
})
```

~hint なまえは ちがっても いい？

すきな なまえでも うごくよ。でも、なにを する 関数か わかる なまえに すると、あとで 読みやすいね。

hint~

## 1つめの ほうせき

``||robot:ロボットを うごかす||`` の 中で、1つめの ほうせきを ひろって もどろう。

うしろを むく ところでは、``||functions:関数||`` に ふえた ``||functions:呼び出し うしろをむく||`` を つかうよ。

```blocks
function うしろをむく () {
    robot.turnRight()
    robot.turnRight()
}
robot.onRun(function () {
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.forward()
    うしろをむく()
    robot.forward()
    robot.forward()
    robot.turnRight()
})
```

## 2つめの ほうせきと ゴール

おなじように、2つめの ほうせきを ひろって、ゴールまで いこう。

```blocks
function うしろをむく () {
    robot.turnRight()
    robot.turnRight()
}
robot.onRun(function () {
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.forward()
    うしろをむく()
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.forward()
    うしろをむく()
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.forward()
})
```

## できたね！ @showdialog

``||functions:呼び出し うしろをむく||`` を おくと、関数の 中の ブロックが ぜんぶ うごくんだ。

なにを して いるか **なまえで わかる** から、プログラムが 読みやすく なったね。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(42)
```
