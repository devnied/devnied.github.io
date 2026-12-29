---
layout: post
title:  "NFC Reader - Tag Scanner"
date:   2026-12-27 00:00:00
categories: projects
img: /css/img/road.jpg
sepStyle: home
tags: iOS NFC Apps
desc: "NFC Reader - Tag Scanner reads and writes NFC tags on iPhone: links, contacts, Wi-Fi, locations. Chip details, password protection, no account."
lastmod: 2026-12-29
schema: WebPage
entities: [app-nfc-reader]
---
<img class="icon-app" alt="NFC Reader - Tag Scanner app icon" src="/images/nfc-reader-pro-ios/icon.jpeg"/>

NFC Reader - Tag Scanner is an iPhone application that reads and writes NFC tags.
Hold the iPhone near a tag to see what it contains, or store a link, a contact or a Wi-Fi network on it.
It needs no account and requires iOS 17 or later.
The app is free and supported by ads. A one-time purchase removes them, with no subscription.

## Screens

<div class="screen-container">
    <picture>
        <source srcset="/images/nfc-reader-pro-ios/screens/scan.avif" type="image/avif">
        <img class="screen" src="/images/nfc-reader-pro-ios/screens/scan.jpg" width="840" height="1826" alt="NFC Reader - Tag Scanner: scan screen" loading="lazy"/>
    </picture>
    <picture>
        <source srcset="/images/nfc-reader-pro-ios/screens/history.avif" type="image/avif">
        <img class="screen" src="/images/nfc-reader-pro-ios/screens/history.jpg" width="840" height="1826" alt="NFC Reader - Tag Scanner: history of scanned tags" loading="lazy"/>
    </picture>
    <picture>
        <source srcset="/images/nfc-reader-pro-ios/screens/detail.avif" type="image/avif">
        <img class="screen" src="/images/nfc-reader-pro-ios/screens/detail.jpg" width="840" height="1826" alt="NFC Reader - Tag Scanner: detail of a tag holding a location, shown on a map" loading="lazy"/>
    </picture>
    <picture>
        <source srcset="/images/nfc-reader-pro-ios/screens/write.avif" type="image/avif">
        <img class="screen" src="/images/nfc-reader-pro-ios/screens/write.jpg" width="840" height="1826" alt="NFC Reader - Tag Scanner: choice of the content to write on a tag" loading="lazy"/>
    </picture>
    <picture>
        <source srcset="/images/nfc-reader-pro-ios/screens/templates.avif" type="image/avif">
        <img class="screen" src="/images/nfc-reader-pro-ios/screens/templates.jpg" width="840" height="1826" alt="NFC Reader - Tag Scanner: link templates such as Google review, WhatsApp and Instagram" loading="lazy"/>
    </picture>
    <picture>
        <source srcset="/images/nfc-reader-pro-ios/screens/tools.avif" type="image/avif">
        <img class="screen" src="/images/nfc-reader-pro-ios/screens/tools.jpg" width="840" height="1826" alt="NFC Reader - Tag Scanner: tools to copy, erase, protect and lock a tag" loading="lazy"/>
    </picture>
</div>

## Read a tag

* Text, web link, phone number, email and SMS
* Contact (vCard) and calendar event
* Wi-Fi network, including open networks
* Location, shown on a map
* Smart Poster
* Tags without NDEF content: the identifier (UID, or IDm and system code for FeliCa)

## Write a tag

* Web link, text, phone number, SMS, email, contact, Wi-Fi network and location
* Several contents on one tag, for example a contact and a link
* Templates for Google reviews, Instagram, WhatsApp, FaceTime and more
* Automatic verification: the tag is read back after writing
* Several tags in a row with the same content
* Copy the NDEF content of a tag to another one, or erase a tag

## Protect a tag

* Password against changes on NTAG213, NTAG215, NTAG216 and MIFARE Ultralight EV1, removable with the same password
* Permanent lock, which makes the tag read-only for good

## Details and history

* Chip type when it can be identified, manufacturer and UID
* Technology: ISO 14443, ISO 15693, FeliCa or ISO 7816
* Memory capacity, space used, and writable or read-only state
* Raw content in hexadecimal
* Several tags scanned in one session
* History with search, favorites, names and CSV export
* Shortcuts and Siri

## Questions

### Can it copy an access badge or a bank card?

No. For access badges and other protected cards, the app only shows the identifier. It does not copy or emulate cards, and it does not read payment cards, passports or identity documents.

### Which tags are compatible?

NFC tags, stickers and cards operating at 13.56 MHz. The iPhone cannot read 125 kHz badges and key fobs. Writing requires a rewritable NDEF tag that is not locked.

### Can a tag share a Wi-Fi network?

Yes. The app stores the network on a tag, and scanning that tag with the app joins the network without typing the password.

### Where is the scan history stored?

On the iPhone. The app does not sync it with any server.

## Links

<a href="https://apps.apple.com/us/app/nfc-reader-tag-scanner/id1324286598" target="_blank" rel="noopener" class="no-icon"><img src="/images/badges/en/app-store.svg" width="138" height="46" alt="NFC Reader - Tag Scanner on the App Store" loading="lazy"></a>

[Terms of Use](/ios/nfc-reader-cgu-en.html) - [App Privacy Policy](/ios/nfc-reader-privacy-en.html)
