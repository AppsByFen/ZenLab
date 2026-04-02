# ZenLab

A react native app that lets you create ambient soundscapes.

## terminology
- sound:
    - has a link to a sound file
    - has tags
- ambience:
    - a mix of sounds with volume, balance and looping info
    - some are already defined
    - has tags

## Layout
- top right: settings icon
- top left: hamburger menu icon
- bottom tabview menu:
    - sounds page
    - custom page
    - favorites page
    - timer
- sounds page:
    - contains multiple premade sound mixes
- custom page:
    - contains sounds in different categories, category picker pinned at the top of the page
- favorites page:
    - contains favorite ambiences
- audio player widget:
    - floating at the bottom of the page
- audio editor
    - opens in full page popup when audio player is tapped
    - lists the currently active sounds
    - users can remove them
    - save audio mix as a new custom ambience
    - top: name, save button, fav button

## ambience tags:
- nature
    - sunny meadow
    - spring forest
    - rainy forest
    - tropical forest
- dark
    - night forest
- at home
- environmental
- rain
- custom
- favorite

## sound tags (tags, one sound can have multiple):
- waterfront
    - beach wave
    - lakeshore
    - creek
    - river
    - fountain
    - drips
    - seagulls
- animals
    - crickets
    - birds
    - wolf
    - cicadas
    - cows
    - seagulls
    - cat purr
- countryside
    - cows
    - cowbell
- forest
    - crunchy leaves
    - rustling leaves
- urban
    - coffee shop
    - keyboard
    - sirens
    - people talking
- underwater
    - bubbles
    - whale sound
- home
    - fireplace
    - coffee pot
    - fan
- weather
    - light rain
    - strong rain
    - gentle breeze
    - strong wind
- east asia (zen)
    - wind chimes
- instrumental
- transportation
    - train
    - car
    - airplace
- white noise