---
title: "Post Quantum Encryption just became Post AI Encryption"
description: "Post Quantum Encryption"
pubDate: "2026-12-09"
tags: ["All", "Technology"]
draft: false
image: /weebly/img-1388-jpg.jpg
---

There is a lot of discussion right now about post-quantum cryptography (PQC). I've studied quantum and AI for years, so it seemed appropriate that I put out a blog on the topic. I try to write my more technical blogs in an approachable manner, so forgive me if I oversimplify a few things for the purpose of garnering a general understanding. 

First, what's going on?

1) Most of the public key encryption the internet relies on is based on math that will be solved by quantum computers. One of the common types you'll hear about is RSA, named for its inventors: Rivest, Shamir, and Adleman. It works based on the principle of multiplying two very large prime numbers together. Doing that is quite easy for a computer, but taking the result and figuring out which two large prime numbers were multiplied together to get the result is quite difficult. (It would take a regular computer thousands of years to do so if you use large enough primes.) 

It's considered a one-way trapdoor. Easy to go through one way, very hard to go through the other way. 


So, post quantum encryption is all about coming up with new types of encryption because quantum computers, when they exist at scale, will be really good at factoring large numbers, and hence able to decrypt things by figuring out what two primes were used in the encryption.

There are already new methods of encryption that don't use this method, and  are "resistant" to quantum computers solutions, or "Post-Quantum Cryptography" simply referred to as PQC.

2) Quantum computers large enough to factor these really large numbers are still a number of years out. Estimates vary, but in general, industry felt comfortable that it had **years** to get things over to a new encryption standard. The effort to switch to post-quantum encryption methods has been talked about, but for many organizations, the journey hasn't really started in any significant way.

3) AI came along and in the past month has done some remarkable mathematical things. For example, a mathematician, using Claude, devised a proof for the Riemann hypothesis. It is a problem mathematicians have been working on for 167 years since Riemann proposed it in 1859. In addition, some of the leading foundation models have started to find weaknesses in other advanced cryptographic methods, even some of the approaches that are PQC. (though not the NIST PQC standards)

**So, simply put: Encryption is based on math, AI is starting to get REALLY good at math, and so the need to switch to a method that isn't based on basic math like factoring needs to be sped up.**

Some people are calling post-quantum encryption, post-AI encryption now because the concern is that AI will figure out how to break encryption before quantum computers even arrive on the scene.

**Why is breaking encryption so scary?** I explored this in my novel *The Quantum Contingent*. Everything depends on encryption, and when it fails, suddenly a bad guy could access your bank, your air traffic control system, and your power plant control systems all at once.

The first step businesses need to take is to inventory everything they have that depends on encryption so they can prioritize where to start. It's a long list. It's not just passwords. Often hardware has "hard wired" encryption built into it which will require a hardware replacement: think cars, control systems, medical devices. In addition, digital signatures, which prove something is authentic, rely on math-based encryption for their security.

The hackers already have a store of encrypted data. When hackers break into businesses and steal data, they often archive data that has been encrypted, just waiting for the day that they will be able to decrypt it using quantum computers! (Harvest Now, Decrypt Later) The day they can decrypt it may arrive earlier if AI figures out how to do that using regular computers.

The scary part is mostly for institutions to worry about. As an individual, nothing has changed.  
- Use passkeys where possible, 
- Enable 2-factor authentication, 
- and use strong passwords. 

A lot of the work is in the hands of software vendors or institutions that have encrypted your data to keep it safe.

In summary, on December 2nd, the NSA issued a warning to accelerate the move to PQC. The US and UK have set a target of the start of 2031 to achieve this goal. That may sound far away, but it will be here very quickly.

Feel free to ask questions in the comments and I'll do my best to answer in an understandable way. AI is developing quickly, and as a result, technology is changing faster than ever. 

May your passwords be strong, and your data stay secure.

Greg

Today's photo is me standing in a National Supercomputing site.


[![](/weebly/img-1388-jpg.jpg)](/weebly/img-1388-jpg.jpg)


