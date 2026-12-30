---
layout: post
title:  "Proofreading my dad"
date:   2026-12-30 01:00:00 +0000
blurb: "Forty-odd years of sermons, two rounds of AI and a pen"
og_image: /assets/img/content/nibscript/proofreading_wide.jpg
published: true
---

<img src="{{ "/assets/img/content/nibscript/proofreading_wide.jpg" | relative_url }}" alt="A robot hand with a pencil and a human hand with a red pen correcting a page in an old typewriter" style="width:100%"/>

My dad has been preaching since the late 1970s, and for most of that time his sermons lived wherever he had put them down. Some were typed and printed on rolls of printer paper that he later scanned in, some were Word documents from various decades, and during COVID he was giving his services online.

He wanted to write a book, and it's very hard to find the red thread through forty-odd years of your own work when it's spread across that many formats. So in October 2023 I set out to put them all in one place, and I called it [The Automated Anglican](https://kevin-brew.github.io/).

## Page two comes first

The oldest sermon with a date on it is from Remembrance Sunday in November 1979. It was typed on a typewriter, and when it was scanned the pages went in sideways, two to a sheet, with page two sitting to the left of page one.

<img src="{{ "/assets/img/content/sermons/sermon_wide.jpg" | relative_url }}" alt="The scanned 1979 typescript, with page two on the left and page one, headed Remembrance Day, on the right" style="width:100%"/>

A machine reads from left to right, so as far as it was concerned the sermon began in the middle of a sentence with "were doubtless looking forward to a time when the war would be over". It got to the title about half way down, and then it read page four before page three. Along the way Ireland became "Treland", Europe became "Burope", and Martha, who mourned the death of her brother Lazarus, "moviamed" him instead.

It was Tesseract that turned this scan into text (Google's Vision API got a go in the archive as well), and then I handed that text to a GPT model to clean up. I had asked it to fix the sort of mistakes that scanners make, to work out the date (most of them didn't have one, just hints) and to write a short summary. With this one it also put the pages back in the right order and sorted out poor Martha. There are over 700 sermons and notes on the site now, and there's no way I'd have got through those by hand.

## A particularly Sunday

So was it right? Mostly, and I think "mostly" is where it gets interesting.

If you read that 1979 sermon on the site today, there's a line that says "while this particularly Sunday is called Remembrance Sunday". This is what's on the page:

<img src="{{ "/assets/img/content/sermons/particular-sunday.jpg" | relative_url }}" alt="Close-up of the typescript: 'while this particular Sunday is called', with the letters ly typed over with x's" style="width:100%"/>

Dad had typed "particularly", noticed, and gone back over the last two letters with x's, because that's how you deleted something on a typewriter. You or I can see that straight away. Tesseract saw a smudge and guessed "particularty", and the GPT model, trying to be helpful, corrected it to the nearest real word. Between them they had put back the mistake he took out in 1979!

It was Claude that spotted this one, when we were checking the facts for this post against the original scan. The cleaned-up text reads well, so there's nothing in it to make you stop, and you only find it if you go back to what he actually typed.

## The book, and the pen

Now I'm preparing the book, which is called *Remembering Who We Are*. Claude pulls the threads together across the sermons and publishes the result as an ebook, and then [Nibscript](https://nibscript.ie) (the thing I'm building to connect Claude to my reMarkable tablet) puts it on the tablet for me.

<img src="{{ "/assets/img/content/sermons/remembering-who-we-are.jpg" | relative_url }}" alt="The cover of Remembering Who We Are, a collection of sermons from Canon Kevin Brew, open on my reMarkable" style="width:100%;max-width:420px;display:block;margin:0 auto"/>

Then I go through it the way I'd go through any proof, slowly and with a pen. I check it against what he actually said, and I write my corrections in the margins. When I'm done, Claude pulls the ebook back with my annotations on it and makes the changes in the text, and the next draft goes back to the tablet so that I can read it again.

It has turned out to be a good way to copy edit, because nothing I catch gets lost between the margin and the next draft. It also puts the slow part in the right place. The machine can read 700 sermons faster than I can read one, but it's my dad's name on the cover, so somebody who knows how he talks needs to read every line.

## Looking back

I wrote recently about [knowing when it's wrong]({{ "/2026/12/29/knowing-when-its-wrong" | relative_url }}), and this is the same problem with much higher stakes (for me anyway!). When a demo draws a line in the wrong place I can fix it. If a book puts words in my father's mouth, that's a different sort of bug.

In that same sermon from 1979 he described remembrance as "a looking back to the past in order to prepare for the future". That's a fair description of what we're doing with the book, so I'll keep going with the pen.

*A shorter version of this story is on the [Nibscript blog](https://nibscript.ie/blog/a-book-for-my-father).*
