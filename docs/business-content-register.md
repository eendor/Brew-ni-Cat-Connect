# Business Content Register

**Last Updated:** 2026-11-30
**Maintainer:** Shan (Technical Writer / Documenter)

**Current status (2026-11-30):** The website, the Android app (1.0.8) and the POS integration are live, online pickup orders opened on 2026-11-02, and the Messenger assistant answers people with a role on the Meta app. Phase 9 (QA) is in progress, and the final presentation is on 2026-12-03. The sections below keep their dated history, and [`development-log.md`](development-log.md) records every later change.

This document tracks all business facts, copy, and media assets for Brew ni Cat Connect. It establishes the single source of truth for project data across Phase 2 and beyond.

---

## 1. Single Source of Truth Policy

* **Menu & Pricing Source of Truth:** Supabase database is the sole source of truth for current menu items and pricing.
* **Menu Posters & Static Images:** Physical/posted menu posters serve as visual reference only. They are not an authoritative source for real-time item availability or pricing. Update 2026-11-10 (PR #113): the five posters are now also sent as pictures in Messenger when a customer opens a menu category, with a note that their prices may be older than the prices in the chat. They are still only a visual reference; the chat's prices come from the live menu.

---

## 2. Business Content Status Register

| Data / Asset Area | Details / Value | Status | Owner Approval Required? | Notes / Instructions |
| :--- | :--- | :--- | :--- | :--- |
| **Official Logo & Branding** | Store logo and color palette assets stored in `/public/images/` | **Confirmed** | Approved | Sourced from official brand folder. |
| **Store Address & Location** | **Address:** Abellera St, Poblacion, Kabacan, Cotabato 9407, Philippines<br>**Landmark:** Beside Pulido Eatery | **Confirmed** | Approved | Exact street level details and landmark verified. |
| **Contact Information** | **Phone:** 0976 630 4785<br>**Email:** popotpulido06@gmail.com | **Confirmed** | Approved | Active store contact details confirmed. |
| **Social Media Links** | **Facebook:** Confirmed<br>**TikTok:** Confirmed<br>*(Note: Instagram is explicitly omitted/not supported)* | **Confirmed** | Approved | Official FB and TikTok channels active. No Instagram. |
| **Operating Hours** | **Open 11 AM to 9 PM, Monday to Friday, and 1 PM to 9 PM on Sunday. Closed every Saturday.** Customers should check Facebook or contact the shop for any schedule changes. | **Confirmed** | Approved | Owner confirmed Sunday closure on 2026-09-24 and opening hours of 11 AM to 10 PM on 2026-10-11 (both relayed by Lead Developer). Updated 2026-10-24 from the shop's posted "We are open" schedule (relayed by Lead Developer): Monday to Friday 11 AM to 9 PM, Sunday 1 PM to 9 PM, closed Saturday. This replaces the Monday to Saturday hours and the Sunday closure. |
| **Payment Methods** | **Accepted:** Cash, GCash<br>*(Note: Maya / Maya QR removed)* | **Confirmed** | Approved | Cash on pickup and GCash accepted only. |
| **Delivery Model** | * Customer messages a local rider with the order summary.<br>* The rider orders at Brew ni Cat for the customer and picks it up.<br>* The rider delivers to the customer's address.<br>* Delivery fee, timing and payment are agreed with the rider.<br>* No in-house delivery fleet; Brew ni Cat does not book riders or charge rider fees. | **Confirmed** | Approved | Customer-arranged external rider model from the Phase 2 client brief. Updated 2026-10-18: the lead developer confirmed that the rider orders at the shop for the customer. Updated 2026-10-30: on 2026-10-28 the owner asked for rider orders to be tracked in the system too. That is still being decided, so rider delivery works as described here until it is confirmed. |
| **Rider Delivery Services** | [GutomKa Express Kabacan](https://www.facebook.com/GutomKaExpressKabacan)<br>[Papa's Delivery](https://www.facebook.com/papa.s.delivery.2025)<br>[Momshie's Pamalengke and Delivery Kabacan](https://www.facebook.com/profile.php?id=100072119632881)<br>[M&S Delivery Express Kabacan](https://www.facebook.com/profile.php?id=100065168154381)<br>[OZMO Delivery Kabacan 2.0](https://www.facebook.com/profile.php?id=61595537931810)<br>[Minute Delivery Kabacan](https://www.facebook.com/MinuteDeliveryKabacan2)<br>Logos in `public/images/riders/` | **Confirmed** | Approved | The three Facebook links came with the Phase 2 client brief (2026-08-24). Names and logos added 2026-10-18 (PR #25), supplied by the lead developer: the logos are the services' public profile photos, resized to 256 × 256 px with metadata removed, and their cover photos are not used. Listing a rider is not an endorsement or partnership. GutomKa Express Kabacan (listed first), OZMO Delivery Kabacan 2.0 and Minute Delivery Kabacan added 2026-11-04 (PR #90), supplied by the lead developer, with their logos prepared the same way. |
| **GCash QR Code** | Shop counter QR Ph code, redrawn as `public/images/payment/gcash-qr.svg` | **Confirmed** | Approved | Shown on the pickup checkout step when the customer picks GCash (PR #29). |
| **Menu Product Photos** | Ten product photos in `public/images/menu/items/`, EXIF/GPS removed. Six were supplied by the shop (Takoyaki, Buldak Carbo, Buldak Cheese, Fries, Cat-Feine, Matcha), one per card. Four are drink flavor photos (Vanilla Matcha Meow, Dirty Neko, Vanilla Oreo Whisker, Caramel Matcha Tail), shown in the Menu 3D viewer when that flavor is picked; Vanilla Oreo Whisker is also the Oreo card photo. Menu-board images are not used on cards. | **Confirmed** | Approved | Shop-provided photos, approved for the Menu on 2026-10-15 (PR #16). The four flavor photos were added on 2026-10-20 (PR #32), supplied by the lead developer. Items without a matching photo stay imageless. |
| **Menu Items & Pricing** | Product catalog in Supabase DB | **Confirmed** | Approved | Supabase DB holds official pricing. Posters are secondary visuals. |

---

## 3. Confirmed Business Details Summary

1. **Address & Location:**
   **Address:** Abellera St, Poblacion, Kabacan, Cotabato 9407, Philippines
   **Landmark:** Beside Pulido Eatery

2. **Contact Information:**
   **Phone:** 0976 630 4785
   **Email:** popotpulido06@gmail.com

3. **Social Media Links:**
   **Facebook:** Confirmed
   **TikTok:** Confirmed
   *(Note: Instagram is explicitly omitted/not supported)*

4. **Operating Hours:**
   **Open 11 AM to 9 PM, Monday to Friday, and 1 PM to 9 PM on Sunday. Closed every Saturday.** Check the official Facebook page or shop contact details for any schedule changes.

5. **Payment Methods:**
   **Accepted:** Cash, GCash
   *(Note: Maya / Maya QR removed)*
   **GCash QR:** Confirmed; shown on the pickup checkout step for GCash (PR #29).

6. **Delivery Model:**
   * Customer messages a local rider with the order summary.
   * The rider orders at Brew ni Cat for the customer, picks it up and delivers it to the customer's address.
   * Delivery fee, timing and payment are agreed with the rider.
   * No in-house delivery fleet; Brew ni Cat does not book riders or charge rider fees.
   * Listed riders: GutomKa Express Kabacan, Papa's Delivery, Momshie's Pamalengke and Delivery Kabacan, M&S Delivery Express Kabacan, OZMO Delivery Kabacan 2.0, and Minute Delivery Kabacan, linked to their public Facebook pages from Contact and Checkout.

7. **Menu & Pricing Source of Truth:**
   * Supabase database is the sole source of truth for current menu items and pricing.
   * Physical/posted menu posters serve as visual reference only.