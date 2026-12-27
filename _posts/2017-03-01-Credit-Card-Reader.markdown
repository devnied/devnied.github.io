---
layout: post
title:  "Credit Card Reader NFC Pro & Free"
date:   2017-03-01 00:00:00
categories: projects
img: /images/credit-card/cover.jpg
tags: Android Apps EMV NFC
desc: "Credit Card Reader NFC is an Android app that reads the public data of contactless EMV bank cards: Visa, Mastercard, American Express, CB and more. Works offline."
lastmod: 2026-12-27
schema: WebPage
entities: [app-card-reader, app-card-reader-pro, emv-library]
---
<img class="icon-app" alt="Credit Card Reader NFC app icon" src="/images/credit-card/icon-pro.png"/>

Credit Card Reader NFC is an Android application made to read public data on an NFC banking card compliant with EMV norm.<br/>
This application is an analysis tool to read contactless NFC EMV credit cards data.

## Functionalities

<u>Infos</u>

* In some new EMV card, holder name and the transaction history have been removed by issuer to protect privacy.
* Be sure your card is NFC compliant (NFC logo printed on them).
* This app is not a payment app and does not contain ads.

<u>Security</u>

* This app doesn't access to Internet (No Internet permission).
* Sources of the library available on [Github](https://github.com/devnied/EMV-NFC-Paycard-Enrollment)


<u>Compatible EMV cards</u>

* Visa
* American Express
* MasterCard
* LINK (UK) ATM network
* CB (France)
* JCB
* Dankort (Denmark)
* CoGeBan (Italy)
* Banrisul (Brazil)
* Saudi Payments Network (Saudi Arabia)
* Interac (Canada)
* UnionPay
* Zentraler Kreditausschuss (Germany)
* Euro Alliance of Payment Schemes (Italy)
* Verve (Nigeria)
* The Exchange Network ATM Network
* RuPay (India)
* ПРО100 (Russia)

## Questions

### Can Credit Card Reader NFC make payments?

No. It is an analysis tool that only reads the public data of a card.

### Does it send card data over the Internet?

No. The app does not have the Android Internet permission. The card number is also masked by default.

### Why are the holder name or the transactions missing?

On some newer EMV cards, the issuer has removed the holder name and the transaction history to protect privacy.

### What does the Pro version add?

It reads and stores multiple cards, reads the card's applications, shows an extended history and exports data. It can also disable launching the app when an NFC card is detected.

### Is the source code available?

The card-reading library is: [EMV-NFC-Paycard-Enrollment](https://github.com/devnied/EMV-NFC-Paycard-Enrollment), written in Java under the Apache 2.0 license.

## Screens

<div class="screen-container">
    <img class="screen" src="/images/credit-card/screen1.png" alt="Credit Card Reader NFC: card details read over NFC" loading="lazy"/>
    <img class="screen" src="/images/credit-card/screen2.png" alt="Credit Card Reader NFC: the card&rsquo;s transaction log" loading="lazy"/>
    <img class="screen" src="/images/credit-card/screen3.png" alt="Credit Card Reader NFC: raw EMV data returned by the card" loading="lazy"/>
</div>

## Links

<div class="app-version container-twelve">
    <div class="pricing-table package-three six columns ">
        <div class="title">
                <img style="margin-top: 5px;" src="/css/img/p_Android.png" alt="Android" width="150" height="27" >
        </div>
        <div class="price">
            <a href="https://play.google.com/store/apps/details?id=com.github.devnied.emvnfccard" target="_blank" class="no-icon" alt="Download free version">
                <img src="https://play.google.com/intl/en_us/badges/images/generic/en_badge_web_generic.png" alt="Credit Card Reader NFC on Google Play" width="170">
            </a>
            <span>Free version</span>
        </div>
        <ul class="package">
            <ul>
                <li>Read one card</li>
                <li>Track 1&2 data</li>
                <li>Simple history</li>
                <li>
                   <div class="app-doc">
                        <a href="/android/credit-card-reader-cgu-en.html" aria-label="App Legal Notices — Credit Card Reader NFC Free">App Legal Notices</a>
                        <a href="/android/credit-card-reader-privacy-en.html" aria-label="App Privacy Policy — Credit Card Reader NFC Free">App Privacy Policy</a>
                    </div>
                </li>
            </ul>
        </ul>
    </div>
    <div class="pricing-table package-one six columns">
            <div class="title">
                <img style="margin-top: 5px;" src="/css/img/p_Android.png" alt="Android" width="150" height="27" >
            </div>
            <div class="price">
                <a href="https://play.google.com/store/apps/details?id=com.github.devnied.emvnfccard.pro" target="_blank" class="no-icon" alt="Download pro version">
                    <img src="https://play.google.com/intl/en_us/badges/images/generic/en_badge_web_generic.png" alt="Credit Card Reader NFC Pro on Google Play" width="170">
                </a>
                <span>Pro version</span>
            </div>
            <ul class="package">
                <ul>
                    <li><b>Read multiple cards</b></li>
                    <li><b>Store cards</b></li>
                    <li><b>Read applications</b></li>
                    <li>Track 1&2 data</li>
                    <li>Extended history</li>
                    <li>Export data</li>
                    <li>Disable application launch with NFC</li>
                    <li>
                       <div class="app-doc">
                            <a href="/android/credit-card-reader-pro-cgu-en.html" aria-label="App Legal Notices — Credit Card Reader NFC Pro">App Legal Notices</a>
                            <a href="/android/credit-card-reader-pro-privacy-en.html" aria-label="App Privacy Policy — Credit Card Reader NFC Pro">App Privacy Policy</a>
                        </div>
                    </li>
                </ul>
            </ul>
        </div>
</div>
