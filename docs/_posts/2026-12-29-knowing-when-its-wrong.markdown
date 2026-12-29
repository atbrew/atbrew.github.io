---
layout: post
title:  "Knowing when it's wrong"
date:   2026-12-29 00:30:00 +0000
blurb: "Fifteen years, a few AIs and one very small support vector machine"
og_image: /assets/img/content/svm/svm_wide.png
published: true
---

Last January I had a demo that looked finished. You put some x's and o's on a canvas, press Train, and a line appears to separate them. The tests passed, and the commit message even said the training was fixed. But when I played with it, it only worked some of the time.

I think knowing when things go wrong is now one of the most important skills we have when we build software, because AI has become so good at making things that look right. This is the story of one small project that shows why, and it took about fifteen years (mostly because I kept wandering off).

Here's the demo with the bug fixed, so have a go and see if you can confuse it.

{% include svm-demo.html %}

## Round one: me, 2011

Back in October 2011 I had just read *JavaScript: The Good Parts*, and I decided the way to get going with the language was to write a support vector machine in it. I'd already written the hard bit in Java during my PhD, so how long could it take to do it again?

A support vector machine draws a line between two groups of points, and it tries to leave the widest gap it can on either side of that line. To find the line I needed an algorithm called Sequential Minimal Optimization (SMO to its friends), which adjusts two points at a time, over and over, until there's nothing left to improve.

I got a test framework in place, wrote the kernel, and put the pseudocode for the whole algorithm at the top of the file as comments so that I could work through it. Then I got as far as the training loop, which is the part where the learning actually happens, and this is [what I left there](https://github.com/atbrew/Javascript-Support-Vector-Machine/blob/b5624b22a29b1125d7883699d6cfb324035cad76/src/jsmine_smo.js):

```js
while(num_changed > 0 || examine_all){
  num_changed = 0;
  if(examine_all){
    training_examples.forEach(function(value,i,arr){/**do shit **/});
    examine_all = false;
  }
}
```

So why stop there, right at the interesting bit? Because for me it wasn't the interesting bit. What I loved about JavaScript, once you stuck to the good parts, was the beauty of the language. Functions are just values you can pass around, so the kernel could be a function that you hand to the trainer. That matters because of something called the kernel trick, where swapping that one function lets you work as if your points had been projected into a much bigger space (a Hilbert space, if you want to look it up) without ever having to work out where they land. It meant I could use the same projection techniques I had built in my Java library.

I only wrote the simplest kernel, the linear one, but that was enough to prove to myself that the idea would carry over. Once I'd done that I got bored. It was a "solved problem", so I moved on, and it was years before I picked it up again.

## A detour through 2023

By 2023 GPT had arrived, and I did lots of cool things with it that year.

In April I got a Raspberry Pi to [cast my PS5 to a Chromecast](https://github.com/atbrew/chrome-throw) on the other side of the room. The picture did get there, it was just far too laggy to play a game on!

Then there was Hideprice, a site I had built for my wife and with my wife years before. GPT could write Terraform files (the scripts that describe what you want your cloud provider to set up), so I used it to get the site deployed again. It worked, but it also came up with some expensive ways to deploy a small site. What had cost me 7 dollars a month at the end of my PhD was now costing more, partly because of cloud bloat and partly because GPT had taken a toy service and made it ready to scale to an audience it was never going to have. Thank god I had cost alerts set up in AWS!

## Round two: a coding agent, April 2025

In April 2025 I finally went back to the SVM, this time with an AI coding agent, and I have a commit called "Vibe Coding my way to relearning SMO" to show for it. It was a well-known algorithm and the pseudocode was already sitting in the file, but I ended up going around in circles. The agent would introduce a bug and then offer me a way to solve it, the solution would introduce a different bug, and it would fix that one by putting the first one back in. It was a very annoying loop!

At the time I actually thought the numerical accuracy of JavaScript might be what was killing me. It probably wasn't, because a JavaScript number is the same 64-bit floating point number as a double in Java, where I'd had this working years before.

I think that wrong turn is interesting though. I had deep, deep knowledge of Java, right down to the level of the JVM, so in Java I'd have known where to look. In JavaScript I didn't have that, so I ended up suspecting the language itself. That kind of deep language expertise used to really matter, but it also stopped us traversing languages, because moving to a new one meant leaving behind so much of what you knew.

The placeholder did become a real training loop in the end, and it could separate a toy problem with four points in it. It still wasn't something you could use though, because there was no simple way to ask it about a new point and nothing to look at, so I left it there.

## Round three: Gemini, one night in January

On 15 January 2026 I opened it up again, this time with Gemini. At 23:14 I committed a modern test setup and a proper way to make predictions, and at 23:35 I committed the interactive demo. That's twenty-one minutes between the two commits, after fourteen years of coming and going (mostly going). What strikes me is just how fast things have evolved.

So was it finished? Not quite. When I played with the demo it worked some of the time, but as I tried different configurations it would eventually stop working, and I couldn't tell you why.

The commit from that night passes all its tests, and the message on it says the SVM training was fixed. But if you look at the diff, the training code hasn't changed at all. What changed was the testing, which now accepts 0.9999999999999996 as close enough to 1 (a perfectly reasonable thing to do, but not what I'd understand by "fixed").

## Round four: Claude goes looking for the bug

This December I asked Claude to pick up the repo and track down why the demo only worked some of the time. I couldn't remember exactly what I'd seen go wrong, so I can't swear this was it, but it did find a bug that fits.

The demo was handing the trainer raw pixel positions, so a point might sit at 550 across and 400 down, and with numbers that big the algorithm can need a huge number of passes to settle. It was only allowed 100. If your two groups of points were nicely separated it got there in time, but if they overlapped it often ran out of passes, and the page went ahead and drew the half-finished line without telling you.

The fix was to scale the points down before training, let it run for longer, and have the page say so if it still didn't finish. Claude also turned up three smaller problems along the way:

1/ A perfectly vertical line was never drawn, because the code divided by zero.

2/ If you put an 'x' and an 'o' on the same spot they were ignored, because of a comparison that was the wrong way around (that one had been there since the coding agent's attempt in 2025).

3/ Some small but useful steps were being thrown away as too small to bother with.

To check it, Claude ran the old and new versions on 60 random sets of 16 overlapping points. The share of points on the wrong side of the line went from 29% to 13% (it can't get to zero, because no straight line can separate groups that overlap). On points that were cleanly separated both versions got everything right, which is why the demo could look fine if you only tried the easy cases. The [pull request is here](https://github.com/atbrew/Javascript-Support-Vector-Machine/pull/1) if you'd like the details.

<img src="{{ "/assets/img/content/svm/before-after.png" | relative_url }}" alt="The same overlapping points before and after the fix: the old line cuts across both groups, the new one runs between them" style="width:100%"/>

## So who would notice?

Writing the code went from years to minutes, but working out whether the code is right didn't speed up anything like as much. I think that changes which kind of knowledge matters.

Knowing one language inside out matters less than it did, which is freeing, because we can finally move between languages without starting again. Knowing the problem inside out matters more. It helped that I had an idea of what an SVM should do, because the tests and the commit message were both telling me everything was grand. It was the same with Hideprice, where what GPT built did work, and you had to know what a toy site should cost to see that it was wrong.

I think the same is true for those of us leading teams. When building was slow we had time to notice when something was off, and to a degree the slowness was doing the checking for us. Now a team can have something plausible before lunch, so I'd worry less about "how fast are we shipping?" and more about "who here would notice if this was wrong?" (and would they feel able to say it!).

## Still building

None of this has put me off building, if anything I'm doing more of it. I coded [Nibscript](https://nibscript.ie), which connects Claude to a reMarkable tablet, while I was cooking a stew.

I'm also back at the automated chessboard I [started writing about in 2024](/posts). Claude has been helping me build the CAD models and identify the parts, and when I went to the shop I was even taking photographs of the screws so that I could test them against the parts.

So the chessboard is up next, and hopefully it won't take me fifteen years.
