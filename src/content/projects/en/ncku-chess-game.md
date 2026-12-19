---
title: NCKU Chess Game
summary: A chess game that plays like a card battle. Pieces have HP and attack, skill cards add twists, and two players can play locally or online.
date: 2026-01-02
tags: [Unity, C#, game, networking]
role: Rules and card design, art, debugging
team: true
featured: true
status: completed
cover: ../../../assets/projects/ncku-chess-game.svg
coverAlt: "Placeholder cover for NCKU Chess Game, abstract shapes: a blue half circle and two tilted cards, one white and one coral, on a light blue background"
repo: https://github.com/CoolRanger/ChessCardBattle
---

## Background

A final project for Window Programming, a second-year elective in the Department of Computer Science and Information Engineering at NCKU, built by a team of three. It is a chess game that plays like a card battle: HP, attack values and skill cards are added on top of standard chess rules, and two players can play locally or online.

## Rules and approach

- Built with Unity 6 and C#.
- Every piece has HP and attack (ATK): king 7, queen 4, rook / bishop / knight 3, pawn 1. An attack reduces the target's HP, and a piece is only captured when its HP reaches zero.
- Each turn has 2 actions: move a piece or play a skill card.
- An energy bar and card draws: cards cost energy, and there are 12 skill cards with costs from 0 to 10.
- Supports en passant and promotion, with a piece picker when a pawn promotes.
- Two modes: local play on one computer, and online play over a custom host / client built on Unity Transport. Moves, card plays, draws, promotions and surrenders are synced through custom network messages, with disconnect detection.
- Sound effects, background music and screen shake on attacks.

## Challenges

- **Waiting for a promotion choice**: after a pawn reaches the last rank, the game has to wait for the player to pick a piece. During that time other input must be blocked and the turn must not end early, and in online play the opponent's client also has to trigger the promotion when it receives the move. I added an `isPromotionPending` state to handle this flow.
- **Keeping online play in sync**: playing a card also uses an action, so both clients must count actions the same way or the turns drift apart. I added the action cost of a card to the network message, and added detailed debug output when the hands no longer match, to help track down desyncs.
- **Trading art quality for time**: to finish before the deadline, the card icons and pieces currently use AI-generated images. I plan to replace them with my own artwork.

## Result

The game is complete, and two players can play it locally or online.

## My part

- **Game logic design**: designed all of the game's rules, including piece HP and attack values, the actions per turn, the energy and card-draw system, and the effects and costs of all 12 skill cards.
- **Art**: card icons and pieces (currently AI-generated placeholders, see Challenges above).
- **Debugging**: fixes to the promotion flow, online sync and balance values.
