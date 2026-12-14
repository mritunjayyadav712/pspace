export const USER_PROFILE = {
  name: 'Sir',
  subtitle: 'Personal Edition',
  avatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrAMgKWZHAUFXpkuPXIy1faXYmkkZsI7B6hivLkG0EXmCmUIljzoski6O5sxdB-quCkN0Y1LytHMYht1XFj05ykhKUkAcpnPw1F4Sy8u3lE2fhnVFCzr7a8J__IQkWB6O6dfc6WCSnXhDg4PRhiYsivMzxXeYbv30J6YM3lFG3LkdQ8RRr_0n641XQY06wp4NNmIpOuQB7fq3qQnya2Kebi_07rCr9Yh80tqofSuIjjGxsPF7g',
}

export const INITIAL_TODOS = [
  {
    id: 'todo-1',
    text: 'Finalize architectural notes for studio renovation',
    completed: false,
    priority: 'High',
  },
  {
    id: 'todo-2',
    text: 'Pick up roasted Ethiopia beans from Sightglass',
    completed: false,
    priority: 'Medium',
  },
  {
    id: 'todo-3',
    text: 'Reserve two seats for Friday evening screening',
    completed: false,
    priority: 'Medium',
  },
  {
    id: 'todo-4',
    text: 'Morning 5 km run along Crissy Field',
    completed: true,
    priority: 'Low',
  },
  {
    id: 'todo-5',
    text: 'Organize winter wool coat storage',
    completed: false,
    priority: 'Low',
  },
]

export const DAILY_RECOMMENDATIONS = [
  {
    id: 'rec-past-lives',
    refId: 'past-lives',
    category: 'Movie',
    targetView: 'movies',
    title: 'Past Lives',
    meta: '106 min · Evening watch',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAfwB83KqULqvQEPr5zBeL6o6xwQr9p9AsjibOeyNdafp1j30zIB0y0rxurv9SIjBxeif-g7Rm4LbMCTUIdAeeyrOV5dDs8sR4SYiYl7gqfgewrUryjJvDYIKc97WQjBIPrRkHRJAX8vzkJUxo_k9tdrQirtejYRRYnWavnJ4o4Fs3e3jV_R8v74dQD8tu8pTrdYQthPrU8yZPt3fql8aIJqfTOrcscEH6RdZ6JfVvWpexUoobOTndp9IM',
    alt: 'Quiet twilight street from Past Lives',
    notes:
      "Celine Song's quiet, aching debut about two childhood friends reconnecting across decades in Seoul and New York. Best saved for an unhurried Friday evening.",
  },
  {
    id: 'rec-stonemill-matcha',
    refId: 'stonemill-matcha',
    category: 'Place',
    targetView: 'places',
    title: 'Stonemill Matcha',
    meta: 'Valencia St · Quiet afternoon',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCkQJYKbRl0iorU6_09Ewb8RUPrq9tuSVajTNHQfeoAidWbuwANpyBVzyPFWtmWZqFX5BFj-TIpupgjDTYb6nPTTOJm3P1M3rEKlXyaWBoq03H3aBbQ4YHlL9XPpyPWYkuk6y6_b9EjxHGqTPNNqc6055H8nVvfCIgDnxS7mfSBtiuyZn4kD4-5SQb2cbKp95_3BPVpI8IK8MzBUZwub2dggIU_rYlMjEA-DZ7TZ2Gqum_k3ifbHOLUkxp5ig',
    alt: 'Minimalist Japanese tea house interior',
    notes:
      'Quiet Uji matcha bar with pale oak counters and warm afternoon light. Order the sparkling yuzu matcha and black sesame pastry.',
    address: '561 Valencia St, San Francisco, CA 94110',
    mapsUrl: 'https://maps.google.com/?q=Stonemill+Matcha+San+Francisco',
  },
  {
    id: 'rec-analog-listening',
    refId: 'analog-listening-hour',
    category: 'Experience',
    targetView: 'experiences',
    title: 'Analog Listening Hour',
    meta: '45 min · Unplugged at home',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDr2ATkkQAMSlqcgm5OAE5E2n4F2xRLaH2UFOzzD9mtjUQC-_x3Yu0I3-4Y0lyxyX4q-6Akbak7vwGBkpmaAr2lG_3EgwRnb3cmn-ns3VMBHtwHj82u06-R6T2qJrZNEdtk6Qy5k5OgXyH9WzhS4C731jrttdzVZte-q2BHp99cwYBiAdCtJN9FcZlUeqTkyGhCTt_b3Pg1rjd140842KkSoB2Mi-Y5yfcPz0-Q8hk9RIcdsI3v',
    alt: 'Walnut vinyl turntable and ceramic cup',
    notes:
      'Brew a fresh cup of hojicha, put the phone in another room, and play a full ambient or jazz LP from start to finish without skipping.',
  },
  {
    id: 'rec-botanical-conservatory',
    refId: 'botanical-conservatory',
    category: 'Place',
    targetView: 'places',
    title: 'Botanical Conservatory',
    meta: 'Golden Gate Park · Late walk',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrATSuwxQ9-fzTPnwB-PQEHYQ7rQfMgiP-rnBMjsuDK6hT05hPHRUlUKBrkAQpQbPZ65hrLnwzY5m1E7noGMzmnp02Dit_GvnipvydNURORS0qljYP4lbxiUgCKbwHWOxkyk5PWOtVzAOXBfbRh5h4oiLeLcBA4p44rVfWKProT3EKAfiQ3rc_sQz1DZXxOXisPX7YHQJbJXZ5HzTC6gKAZBjF_8RkpzulSxD6wNYQ7VrMBsEgxBYmtIhTQFM9ZATAU',
    alt: 'Sunlit botanical glass conservatory',
    notes:
      'Victorian glasshouse filled with rare highland ferns and cloud-forest orchids. Best visited right after opening on weekday mornings.',
    address: '100 John F Kennedy Dr, San Francisco, CA 94118',
    mapsUrl: 'https://maps.google.com/?q=Conservatory+of+Flowers+San+Francisco',
  },
]

export const INITIAL_MOVIES = [
  {
    id: 'past-lives',
    title: 'Past Lives',
    status: 'pending',
    notes:
      "Celine Song's quiet, aching debut about two childhood friends reconnecting across decades in Seoul and New York. Best saved for an unhurried Friday evening.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAfwB83KqULqvQEPr5zBeL6o6xwQr9p9AsjibOeyNdafp1j30zIB0y0rxurv9SIjBxeif-g7Rm4LbMCTUIdAeeyrOV5dDs8sR4SYiYl7gqfgewrUryjJvDYIKc97WQjBIPrRkHRJAX8vzkJUxo_k9tdrQirtejYRRYnWavnJ4o4Fs3e3jV_R8v74dQD8tu8pTrdYQthPrU8yZPt3fql8aIJqfTOrcscEH6RdZ6JfVvWpexUoobOTndp9IM',
    alt: 'Past Lives film still',
  },
  {
    id: 'mood-for-love',
    title: 'In the Mood for Love',
    status: 'completed',
    notes:
      "Wong Kar-wai's lush study of restraint, longing, and 1960s Hong Kong corridors. Rewatch the 4K restoration on a rainy night.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD3beDEIU0UkD5SuDrW3VSKuQ5dqNTPZ_OVsOm4UGz193ZuKTZMrJkP5K9zBbAThL1hdsdZ-lMI18pCiN2Sw8T5NGNt8_9QCJ4fgV7MZjCVfmrvhUYuDchTsVhoergWhktZYkQhg7SxhshFDqT0puVAA7TZ5lPk53NtTFTgl_1FgjvNiSZSVouEE4CPLdFpr6_H9HtDYoXFmiGqXJ1MEpfbGAD-CYZGAJ-VJLreJgIa3gcwYMoqZbmAt2OfYu4',
    alt: 'In the Mood for Love film still',
  },
  {
    id: 'anatomy-fall',
    title: 'Anatomy of a Fall',
    status: 'pending',
    notes:
      "Justine Triet's razor-sharp courtroom drama set in a secluded French Alpine chalet. Watch with full attention and no phone nearby.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCukkgu5D1PyurvsuE0HxAoVGtbWXJVEKbJSFPrlpQiWRRnu6KlxyEzEezmOvhL010pkMk1gY2_9t3O7ES7J2G0GywOhW1bCSb6vxmwCPdZBJPFh97t31VaT909IuNJsZrnaraJVYeSjwdgcK9onS4tReY5UHK3fzbFQlP68QxI5DAzLmov8mXZpwzQv77BliLx2a9qY-Xlz_jf6H36es3gB4ALcqYBTjJRF9-zZPE11nmobrZf8L4XE14O',
    alt: 'Anatomy of a Fall film still',
  },
  {
    id: 'the-holdovers',
    title: 'The Holdovers',
    status: 'completed',
    notes:
      "Alexander Payne's warm winter story of a curmudgeonly classics professor snowed in over Christmas break. Great December comfort watch.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDDpuU3HxOxJ7pYB8zj-ipZNiGo1oOm6cEpAC8k3XFZAovk2L2RpXTXcgTbW_ifPzV7nPl-0Yuptgty4Mi5oMzjBGJJEM8EsEGx0yChWtcHn3J8T5d1AU9ZIY196FFIEpG6hkRdk9Pl5SaVttD5V3DSyqLewvryfSHJqMWRqIVPFwtaA-sv-y59awzQ-hwbtQuFixRUbU_ayevIpWrSSs7XC9G8TnVzU3kppWa2vhanJrWgHSf79HvDLQ',
    alt: 'The Holdovers film still',
  },
  {
    id: 'arrival',
    title: 'Arrival',
    status: 'completed',
    notes:
      "Denis Villeneuve's meditative sci-fi drama on language, memory, and time, anchored by Max Richter's score.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAOoWJRwrmkX9J4zDkBKMHMEkqGY9kzH4JSjWhGjuvTJ-4m9U8_-lKVg-f7TGRkHZB1KR9beVTq_9jDhMJyRLnbjUqEe17qA4_oXFWKWBR3MpPFe3vSkptf0fe8YZmYKxASywHvnUFGVySWM2vFDkCEp8gIYUkC1X3TNb_s8cU9JjyUM2b2NlphWZnWljdwIWHm9NIzpZY8ZsaKwPieHFLYDp0JLcg3tnJwmrVFemD6vP5LcKbVCQ',
    alt: 'Arrival film still',
  },
  {
    id: 'drive-my-car',
    title: 'Drive My Car',
    status: 'pending',
    notes:
      "Ryusuke Hamaguchi's unhurried, deeply humane adaptation of Haruki Murakami's short story. Set aside a full Sunday afternoon.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrArhPw7RYK4jiOJyE3bI0B4_oCBY-e_f2csgDuf370DfQSxcnFnt803ZG1zeA3dmmwBh7fPndymxGP4VcyrXA9OpmNtVjSMY8KW7N8-ddCrIGN2xlUthvhmus95A1yMV6UtGIx9cLdCe5MG-pAhMMOeU3Gtcbxo5TEaNym7e6cFWAfEKk7TGZlrHJKjhvmJVYMjegXGBWDOBvwk9k6d6WttJV9YI_5a3CIx7VcmdygZfMKKiZF0P3wWhElj9A',
    alt: 'Drive My Car film still',
  },
  {
    id: 'perfect-days',
    title: 'Perfect Days',
    status: 'pending',
    notes:
      "Wim Wenders' gentle portrait of daily ritual, analog cassettes, and morning light in Tokyo starring Koji Yakusho.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDioJPX6Cfmwwhodtx3yBJ5CVV_LUvzq0Ewa7jX1F03FUwS2y6BPV4FBWLx3lqyA6nStBQmAo-WEV9Vs56rWl8kE96oGJ1F0laVS59JMDWSnAjFuKuL-c2U8y59X_3gKiAupW-Dv3aHYgfWfdOYNoM_IrQL-iaufAA4uuDmX13wkc1099oAS8HL8vX4uJt7FcltHjhPnVDb9BvDz9YBUktj87KgfqgAUc8Rc5XkO76Du0yBx_FEpziB9FdZ',
    alt: 'Perfect Days film still',
  },
  {
    id: 'la-chimera',
    title: 'La Chimera',
    status: 'pending',
    notes:
      "Alice Rohrwacher's poetic, sun-faded Italian fable about memory, treasure, and what lies beneath the surface.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB-b9BZS-a2tjIspzcN-tSc1h6a380GxJPFp_WqdX90KCxX6ENLSBpksEry1phNVQcDju078eF0mwZg39n256nSCy9nw-wqnnFfcDArO1kUB6gcY3YYM-NrwIiPztBcty6_qADjQ5lvcq0MO3qdIq-u4BVtMF8_-MezXT8rnUcB0x4usk-CgICmBSs2026_USqtPa1h-ODdI8cakQgqrrQgnqYP21P9ReM_3jYQ3PmlJTx5BlAtW6drHh4',
    alt: 'La Chimera film still',
  },
]

export const INITIAL_SHOPPING = [
  {
    id: 'ceramic-dripper',
    title: 'Ceramic Pour-Over Dripper',
    price: '₹2,499',
    status: 'priority',
    notes:
      'Matte stoneware V60 dripper paired with a 500ml borosilicate glass carafe. Ideal for morning single-origin brews.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA9IBiII0tAvRGtwZhTSVhfDZkKK57d9tBSXdcaW6eTva93_lAofayirDlOBF2_gruzCmR52vv24t1W7jgbGvwYfcjN92liLvl4cjuYhsiXV7VuAPjxj6eEDjG_9qbC7ft36sIjybGR0BrJszo4Pq23KapkSAQk1eZfBQ9SBhft3mFmYffYu_eD1_NKD6e8AQ4KLKjxxSOi-qFcTOPLcAGvA44HgppBfDpn3eUs8SzOxTrgfUmrW7otF-utgPqs',
    storeUrl: 'https://kinto-usa.com',
  },
  {
    id: 'merino-scarf',
    title: 'Merino Wool Scarf',
    price: '₹3,850',
    status: 'wishlist',
    notes:
      'Fine-knit charcoal merino wool scarf with clean selvedge edges. Lightweight warmth for brisk evening walks.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrASCuSdNxgaiHrjgKsAVEQEdfDgLSzfOHvPqZEsxtzMIEBRzG4hvcLqNr243SjpO9x6bdmzVGWDq2zQ7EIYGQVQf6GTsmHl4AwQzXBFf81Iab0j1cmksMA-tk9GfDWQkXivfFL0Ng0dYSvAAeee_2OLIX35454p4lE0OGA08mQQ-JLoVRxmg8KyVpv0SuXy3kMY7ZTbwZUj0OxokzHBMmu8JFQXXidPPd-KBwZS-b_JdieX2Ly77whZ',
    storeUrl: 'https://cos.com',
  },
  {
    id: 'desk-lamp',
    title: 'Architectural Desk Lamp',
    price: '₹8,900',
    status: 'priority',
    notes:
      'Matte-black anodized aluminum arm with warm 2700K dimmable LED diffuser and weighted brass base.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDuBAGwcP5ASwd99ocf-PvjyzmeCwO4WtJiqJ8QR5DsM4iE6BwiA-wgcdG_bufVqLUkL3ak6TJsBcoznk_P8Y1GFOe-TbNyrxoVDcGyo8MS_5fwgYJBwTnjU3oJ9xQrZtZNgvU9G73gsz8hmt5WosRivHpFoQwiJ7QshOzZZM0cYZhBkKrRxypXoMuwXJAbY73HmF6Rmy2QuiS6A6LKUiO32L4L93FG_xPsXFaJdgHGVBmOOHMvhmbY',
    storeUrl: 'https://flos.com',
  },
  {
    id: 'leather-folio',
    title: 'Cognac Leather Folio',
    price: '₹3,200',
    status: 'bought',
    notes:
      'Full-grain vegetable-tanned A5 notebook cover with refillable fountain-pen-friendly dotted insert.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDxmYBafuyyH2T9hPke8jue3SRpS8AXkpzyZErVyLfvEq8SBV6Y4ylYMLOmNEbR9aYQrF_d3ggYnqJMPPHvKtV6V5CPQJzW2MVLSv8r4a7QVqWKk6jS_pQOHX-LQqXRBgk7oMamQcojrUWZwgzj9cuBxyTTuqGkIUUK9bLt9Wl1aFBE5ywbbm9B0IJ-37eiml8f8_7sQzW60cMhX9FR7xH2ZfA4nDqBhmzy4FBqLallIGm-C5wK4juZ5fOvJw',
    storeUrl: 'https://bellroy.com',
  },
  {
    id: 'studio-headphones',
    title: 'Studio Wireless Headphones',
    price: '₹24,990',
    status: 'wishlist',
    notes:
      'Balanced neutral acoustic profile with active noise cancellation and 30-hour battery life for focused work.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCW3q6L1tczFEOT5uZXdvnMhLsRUoTcUY6VFmFdA5bPOx8u3hsgd-jUd1KmY6hgdvH9XCMu0NUZTncdtKVJhXsqX1AfqeBisBt6_jRJc7_4CHXrIFq8MbotPf5POrumiu419Q8t1KDxxeJbAHah4_QBz-JzFAmkAcHDqR4obcJIPUBfmE8UksQ9nISMhsgu0Ba8lqiPtEWc4GgGq60f53UMYSSUYVjeUbubym_wa0nE4SqIOvvk6pXFfg',
    storeUrl: 'https://bang-olufsen.com',
  },
  {
    id: 'linen-shirt',
    title: 'Belgian Linen Overshirt',
    price: '₹4,200',
    status: 'bought',
    notes:
      'Breathable mid-weight off-white Belgian linen with mother-of-pearl buttons. Softens naturally after each wash.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC5msYEXnuZNIxgN7bkWehFLYRiotMO9KCyEJtbQAiRNCguH9hqMPKWY5HmYU4nlqcg6wzExjOPbPdWyPYMxBTuiG_OeMDR8miCm_iHTCkv4HFLKqFM3x01Qzv1xNgFNuCOUO0k3ZOmhANzCLLLYldkIiat5ENDwC2ANxhVEINsduL0sGGlv1t9W2bOlFLkqvWq4CS_AU24iQudruMzcXaP-KXh3v-sHMiDQKh-BrduikaB1of6zw7326E',
    storeUrl: 'https://muji.com',
  },
  {
    id: 'espresso-cups',
    title: 'Speckled Espresso Pair',
    price: '₹1,650',
    status: 'wishlist',
    notes:
      'Wheel-thrown stoneware 90ml demitasse cups with unglazed tactile base and satin interior glaze.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCjUOS238dT2qF4n21koIX4eySSa0HEfOZR99IEMAmqJ4y5q5O3H1tf13_3TDiKy0rSn59tpkqxbBrRPQoffKwx-CL4-ys3yMfL6laS7atiZ5DKFxhFbU_WnVb8nO7pOh1dpHbHvBbE52sGzaCtzbKzUUXEsr79JOkB2_Ue0t_r8p3u2qU7Zg1dB3niXfBSPnijtWpkEHIYxpdAOlEy870c12xfAOTuK7ZwAXBEfeYOweiHA7fE_P3np7LDGg',
    storeUrl: 'https://hasami.jp',
  },
  {
    id: 'amber-candle',
    title: 'Hinoki & Cedar Candle',
    price: '₹1,890',
    status: 'wishlist',
    notes:
      'Soy-beeswax blend in apothecary amber glass with notes of Japanese cypress, vetiver, and dry cedarwood.',
    image: '/images/shop_candle_amber.png',
    storeUrl: 'https://aesop.com',
  },
]

export const INITIAL_HAVES = [
  {
    id: 'mechanical-keyboard',
    category: 'tech',
    categoryLabel: 'Tech',
    title: 'Aluminum Keyboard',
    date: 'Purchased Oct 12, 2025',
    notes:
      'Anodized silver 65% mechanical board with tactile switches and PBT keycaps. Clean keycaps and lubricate stabilizers every six months.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAt7hAOslh_Nt-SGEHocos7TLDrVFhpAbfwi4EdBdWNHXyO9w-jn8hB7Buv76o0bkyIjP6w7Xt3QdDkMwg29ZT6aqfHOnQypw0lfnzGoZeD9VunzBBkMNfUyNBlQVMD9dZ-9x5o0lozXz0MtRZxDXsDoz4K1LCwZdpKlybBLuryrd-Sb66XnCRTzfOBApjpQY8zhhDen0zPNCWxd9tzpA6q7Cz_--ZeobRDo_-cwWih5hJjeQ31R-ygaJawcddGvN9K',
    maintenance: false,
  },
  {
    id: 'rangefinder-camera',
    category: 'tech',
    categoryLabel: 'Tech',
    title: 'Rangefinder Camera',
    date: 'Purchased Mar 04, 2025',
    notes:
      '35mm f/2 Summicron lens paired with silver rangefinder body. Store in dry cabinet at 45% relative humidity.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA-emEXb4ch3I67TvrP_1lbw-zQ2zoFRVppahOr1NmlE2PX-5rBvRO18uWYWGYVOXDWQeFbAvOhpLXOXfLZUognj0GICaJlbo8QgCPmrFrYGuT9Ic94bf0owH6viIa3HyjaeJ_iIVeAB4vo-NRHAPTBC9vIOLJknSIdtHwVA87xDlC0oFNcJHvVcDlwaeCxYc-WsvTVQQmezTjuWWYCaWKsaXdpvqJ8Vv4CBhOrGfNrVMJLiiKEaZhE7AI',
    maintenance: false,
  },
  {
    id: 'titanium-watch',
    category: 'essentials',
    categoryLabel: 'Essentials',
    title: 'Titanium Field Watch',
    date: 'Purchased Jan 19, 2026',
    notes:
      '38mm brushed titanium case with sapphire crystal and olive woven strap. Automatic movement running +2s/day.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBjIPTQEj56yLMBvmjoB5ejusKzOh3hhqIw3svSdoshVjOIkuVwtyc2uuTHu3h2JYIo1YfEbHe4KaB1R4W0tSGxBLKeLB5vP_Z9abWyD0vBYEDI696pyzHcmWFg5f8RYCbxJB1pLi4jk18cZMW2RfMtJGYmOR88XhGJKgUOFPMbdSt56lLuwqa6cQLyFKSDPDKHzaIlfR6GVevdFSTX8e6rBVw29V_XQ2PUsaAQKJuL2FhHfLk1Q-12Itiz5vE',
    maintenance: false,
  },
  {
    id: 'leather-folio',
    category: 'essentials',
    categoryLabel: 'Essentials',
    title: 'Cognac Leather Folio',
    date: 'Purchased Aug 22, 2025',
    notes:
      'Full-grain vegetable-tanned A5 notebook cover with brass pen loop. Condition leather lightly once per year.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDxmYBafuyyH2T9hPke8jue3SRpS8AXkpzyZErVyLfvEq8SBV6Y4ylYMLOmNEbR9aYQrF_d3ggYnqJMPPHvKtV6V5CPQJzW2MVLSv8r4a7QVqWKk6jS_pQOHX-LQqXRBgk7oMamQcojrUWZwgzj9cuBxyTTuqGkIUUK9bLt9Wl1aFBE5ywbbm9B0IJ-37eiml8f8_7sQzW60cMhX9FR7xH2ZfA4nDqBhmzy4FBqLallIGm-C5wK4juZ5fOvJw',
    maintenance: false,
  },
  {
    id: 'chelsea-boots',
    category: 'wardrobe',
    categoryLabel: 'Wardrobe',
    title: 'Suede Chelsea Boots',
    date: 'Purchased Nov 03, 2025',
    notes:
      'Goodyear-welted dark espresso suede with cedar shoe trees. Brush suede after rainy days and re-spray protector.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCU83IzC6hZho1uUrIxDf4_l7LfZAsAJeRyt5lLCZqvU39LCmJFu9lXjP_k1G2CVSycxeS39Qzch4__8E-Mpa1ux2T3N2bfvQXvQ_P0Ocr6XAwJwd7tTiQfor8MT0fr2CtgRlukauLPo9gCPrdGPpMAM9M2bNLIZpUsCjjiX2L_ZYTR-LC29FedY1pvnnYf7Ca0uoUGIjFmdGcj5iUz-GYK4E41yfaHhpnYZ0EESxV7QYb6QO1fEw_vUevAtg',
    maintenance: false,
  },
  {
    id: 'linen-overshirt',
    category: 'wardrobe',
    categoryLabel: 'Wardrobe',
    title: 'Belgian Linen Overshirt',
    date: 'Purchased Jun 15, 2026',
    notes:
      'Mid-weight off-white Belgian linen. Cold gentle wash and hang dry on wide wooden hanger.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC5msYEXnuZNIxgN7bkWehFLYRiotMO9KCyEJtbQAiRNCguH9hqMPKWY5HmYU4nlqcg6wzExjOPbPdWyPYMxBTuiG_OeMDR8miCm_iHTCkv4HFLKqFM3x01Qzv1xNgFNuCOUO0k3ZOmhANzCLLLYldkIiat5ENDwC2ANxhVEINsduL0sGGlv1t9W2bOlFLkqvWq4CS_AU24iQudruMzcXaP-KXh3v-sHMiDQKh-BrduikaB1of6zw7326E',
    maintenance: false,
  },
  {
    id: 'walnut-turntable',
    category: 'tech',
    categoryLabel: 'Tech',
    title: 'Walnut Turntable',
    date: 'Purchased Feb 11, 2025',
    notes:
      'Belt-driven walnut plinth turntable with elliptical cartridge. Check tracking force and clean stylus monthly.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDr2ATkkQAMSlqcgm5OAE5E2n4F2xRLaH2UFOzzD9mtjUQC-_x3Yu0I3-4Y0lyxyX4q-6Akbak7vwGBkpmaAr2lG_3EgwRnb3cmn-ns3VMBHtwHj82u06-R6T2qJrZNEdtk6Qy5k5OgXyH9WzhS4C731jrttdzVZte-q2BHp99cwYBiAdCtJN9FcZlUeqTkyGhCTt_b3Pg1rjd140842KkSoB2Mi-Y5yfcPz0-Q8hk9RIcdsI3v',
    maintenance: false,
  },
  {
    id: 'cast-iron-kettle',
    category: 'other',
    categoryLabel: 'Other',
    title: 'Cast-Iron Tetsubin Kettle',
    date: 'Purchased Sep 08, 2025',
    notes:
      'Handmade Iwate cast-iron teapot with enamel-free interior. Empty water completely and air dry warm after each brew.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB6-CozCZVf2q2Uc5SDez5VxLkcY3VsujhQTvum7WETojuO6OlKguKJf37746SmoiD7p9zUm2CXafkBs2XmUKH25rdc1qrLPU3W4-_KcIEw2XbkbYKD7dD6y71evWqTGhYXALIWCHmL5v6AmgcfrIhUN1kXe0O19uidZZ7wuB1NEL8toBqFANSO1-6O_R-dteebmhMBuurwp8-PlxrI9zVyjmx0RF4UHhwhWcF3bv6yzHdYr4CnI5OC1-0toanPWA',
    maintenance: false,
  },
]

export const INITIAL_PLACES = [
  {
    id: 'stonemill-matcha',
    status: 'want-to-visit',
    favourite: true,
    title: 'Stonemill Matcha',
    area: 'Mission, San Francisco',
    category: 'Cafe',
    address: '561 Valencia St, San Francisco, CA 94110',
    notes:
      'Quiet Uji matcha bar with pale oak counters and warm afternoon light. Order the sparkling yuzu matcha and black sesame pastry.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCkQJYKbRl0iorU6_09Ewb8RUPrq9tuSVajTNHQfeoAidWbuwANpyBVzyPFWtmWZqFX5BFj-TIpupgjDTYb6nPTTOJm3P1M3rEKlXyaWBoq03H3aBbQ4YHlL9XPpyPWYkuk6y6_b9EjxHGqTPNNqc6055H8nVvfCIgDnxS7mfSBtiuyZn4kD4-5SQb2cbKp95_3BPVpI8IK8MzBUZwub2dggIU_rYlMjEA-DZ7TZ2Gqum_k3ifbHOLUkxp5ig',
    mapsUrl: 'https://maps.google.com/?q=Stonemill+Matcha+San+Francisco',
  },
  {
    id: 'botanical-conservatory',
    status: 'visited',
    favourite: true,
    title: 'Botanical Conservatory',
    area: 'Golden Gate Park, SF',
    category: 'Park',
    address: '100 John F Kennedy Dr, San Francisco, CA 94118',
    notes:
      'Victorian glasshouse filled with rare highland ferns and cloud-forest orchids. Best visited right after opening on weekday mornings.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrATSuwxQ9-fzTPnwB-PQEHYQ7rQfMgiP-rnBMjsuDK6hT05hPHRUlUKBrkAQpQbPZ65hrLnwzY5m1E7noGMzmnp02Dit_GvnipvydNURORS0qljYP4lbxiUgCKbwHWOxkyk5PWOtVzAOXBfbRh5h4oiLeLcBA4p44rVfWKProT3EKAfiQ3rc_sQz1DZXxOXisPX7YHQJbJXZ5HzTC6gKAZBjF_8RkpzulSxD6wNYQ7VrMBsEgxBYmtIhTQFM9ZATAU',
    mapsUrl: 'https://maps.google.com/?q=Conservatory+of+Flowers+San+Francisco',
  },
  {
    id: 'hoshinoya-kyoto',
    status: 'want-to-visit',
    favourite: false,
    title: 'Hoshinoya Arashiyama',
    area: 'Kyoto, Japan',
    category: 'Travel',
    address: '11-2 Arashiyama Genrokuzancho, Nishikyo Ward, Kyoto',
    notes:
      'Riverside wooden ryokan accessible only by boat along the Oi River. Book a corner river-view room for November foliage.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCvf1AGRRdY2QN-dpmG3zDM2O3sXyDoVIlETFVe-XDWbE1hWRmimnnxEIJXUk2EhFnrZSVpANwTsS__BG0UQvy77c8tGduxc2xjHuuyReObskYjHyiDmDjG29U7vPX5K0cIo08EvuvbZwx6eaxpH1NaUi8IYm7OxEXRlg1B5gr6FW2La3Qh94Wy1hdAQd6gg996H_LRVxrkIFR57tfijtrUlenZ86EqiY0hoygp6g0EefDCB85tqqhGzw',
    mapsUrl: 'https://maps.google.com/?q=Hoshinoya+Kyoto',
  },
  {
    id: 'louisiana-museum',
    status: 'want-to-visit',
    favourite: true,
    title: 'Louisiana Museum',
    area: 'Humlebæk, Denmark',
    category: 'Architecture',
    address: 'Gl Strandvej 13, 3050 Humlebæk, Denmark',
    notes:
      'Mid-century Nordic pavilions linked by glass corridors overlooking the Øresund Strait. Plan a full day with train from Copenhagen.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD8MHMG_i4zGviDk_2ELOUuxeuXj8vivpUMTo5XF51x1TMcOCRXyKjdueBpHFEArtcWhFLAAGnXKwvbEBaPFygM-iK4Rlv_U_6t1e2NGZNhwJ5j9FNOholSMje4GDBJ4UwVcFZGEeW4A0RDNIxapNdIBS3pDtgs48i-gjOLFJTSSFPzRqfw5EnMfyKm4vvnA3lMD731ssYcQSXIWhlnHkOMgpEGYjuRFfxlw7qswV4qYQ7KNtWVKPpiJn7qnQg0Pw',
    mapsUrl: 'https://maps.google.com/?q=Louisiana+Museum+of+Modern+Art',
  },
  {
    id: 'sightglass-coffee',
    status: 'visited',
    favourite: false,
    title: 'Sightglass Coffee',
    area: 'SoMa, San Francisco',
    category: 'Cafe',
    address: '270 7th St, San Francisco, CA 94103',
    notes:
      'Spacious timber-loft roastery with an upstairs affogato bar. Great spot to pick up freshly roasted single-origin beans.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCsc6lotQiQrlRKd46oFraoquGhDZZPGgkXFy4OF7E-qPxcY5VpT2d68yfziljTE9YvonsmcMVlD9m-8wrcyQ2DRCJnNbVIiJ_TW5z1AuywrljhZofpmdeXBp829Ss5jSD4K0PHkDjQ8Nd1qLOml4sP9RFuj1yPB6JTwQfqalOiKB9Sn8jgAly1ElsZnbK8q25HFYc-K_BzJ885TQkr8c4HBnDX9DfmhShhzWUyPY7Y7VRzK5tWLIDZ2wCzjVyTGw',
    mapsUrl: 'https://maps.google.com/?q=Sightglass+Coffee+7th+St+San+Francisco',
  },
  {
    id: 'big-sur-coast',
    status: 'visited',
    favourite: true,
    title: 'Big Sur Coastline',
    area: 'Central Coast, CA',
    category: 'Travel',
    address: 'Highway 1, Big Sur, CA 93920',
    notes:
      'Dramatic coastal drive south of Carmel. Stop at Garrapata State Park trailhead and Nepenthe terrace for late afternoon views.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrALBbAO4kLnn5WE0PqoWRZi0Q6BWBrhHp8ICksN_IxHtW2GK8BPAXJHTupOicdzcIrcpuhZ0L_UwOWltVXZiVxfbML5dOeHrNt-6XlwHSPqya7ffuiSBNnfd0pyTE_64P3y2h0qmhoxYXx5jMu2nLBsVTtX3D1jCJNQ84mz1PEKwYwD_WIpBr88bd0S5cFDjxv0wdeALiOFMf4eAQ7sif3KFhewZm6XL-CJAnMXDtSSrc5FXaOtNraz6kr_PHg',
    mapsUrl: 'https://maps.google.com/?q=Big+Sur+California',
  },
  {
    id: 'merci-book-cafe',
    status: 'want-to-visit',
    favourite: false,
    title: 'Merci Used Book Café',
    area: 'Le Marais, Paris',
    category: 'Cafe',
    address: '111 Boulevard Beaumarchais, 75003 Paris',
    notes:
      'Floor-to-ceiling secondhand books lining a quiet courtyard café. Ideal for a morning espresso and reading.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBFefjFRmrJRhITLJXHVIm4yLwI8ubEFsc_bHvXxhJNeiyY3EAK0-YImlxzEviK2LFCc1ZsgHDyCeUrsxMhu2Pjadh1-w1lJzcCTWXZD7Y2oWngMl3Tl6JUIGIX0fnEMbnBGUxkm7lsvsF2UjkWp9hiWzDHOEaCpB2z27wqXrtppZ5d9ADKvdHM-Udf60To1pQrK58-O9yO9ITCTPG3PyonHgifmUZoaGFTPJJKtSC2YE5kHJc-IOIGAJmKVacl',
    mapsUrl: 'https://maps.google.com/?q=Merci+Paris',
  },
  {
    id: 'sea-ranch-chapel',
    status: 'want-to-visit',
    favourite: false,
    title: 'The Sea Ranch Chapel',
    area: 'Sonoma County, CA',
    category: 'Architecture',
    address: '40033 Highway 1, The Sea Ranch, CA 95497',
    notes:
      'Sculptural redwood and cedar sanctuary designed by James Hubbell along the Sonoma bluffs. Pair with a coastal bluff trail walk.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAt-30hKbpYfZ1xI2WxP2MCXfaowAggm2KX2eyMkQIfcjGskqGwf7f1Ucnf-mVK7I7amWFEhQmD9s49GRXww7_dA4qbSNBWcyZJQlHp3Ze0x2s7Ol6OWPl7h615p_mdQtilS5S1WnfswGeKKUSYOB1fea0MQQ9YFzvrbo2XJNsi86jx6eYkpW2hPuIf7SL3iparWlw7Wvp-03DGx2GBgPISyIhuimq484zEbb148ZfdLiyjyuXmnczO',
    mapsUrl: 'https://maps.google.com/?q=The+Sea+Ranch+Chapel',
  },
]

export const INITIAL_EXPERIENCES = [
  {
    id: 'analog-listening-hour',
    title: 'Analog Listening Hour',
    duration: '45 min',
    setting: 'home',
    settingLabel: 'At Home',
    status: 'upcoming',
    notes:
      'Brew a fresh cup of hojicha, put the phone in another room, and play a full ambient or jazz LP from start to finish without skipping.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDr2ATkkQAMSlqcgm5OAE5E2n4F2xRLaH2UFOzzD9mtjUQC-_x3Yu0I3-4Y0lyxyX4q-6Akbak7vwGBkpmaAr2lG_3EgwRnb3cmn-ns3VMBHtwHj82u06-R6T2qJrZNEdtk6Qy5k5OgXyH9WzhS4C731jrttdzVZte-q2BHp99cwYBiAdCtJN9FcZlUeqTkyGhCTt_b3Pg1rjd140842KkSoB2Mi-Y5yfcPz0-Q8hk9RIcdsI3v',
  },
  {
    id: 'morning-pour-over',
    title: 'Single-Origin Pour-Over Ritual',
    duration: '20 min',
    setting: 'home',
    settingLabel: 'At Home',
    status: 'completed',
    notes:
      'Hand-grind 18g of washed Ethiopian beans, bloom at 93°C, and enjoy slowly before checking any screens for the day.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA9IBiII0tAvRGtwZhTSVhfDZkKK57d9tBSXdcaW6eTva93_lAofayirDlOBF2_gruzCmR52vv24t1W7jgbGvwYfcjN92liLvl4cjuYhsiXV7VuAPjxj6eEDjG_9qbC7ft36sIjybGR0BrJszo4Pq23KapkSAQk1eZfBQ9SBhft3mFmYffYu_eD1_NKD6e8AQ4KLKjxxSOi-qFcTOPLcAGvA44HgppBfDpn3eUs8SzOxTrgfUmrW7otF-utgPqs',
  },
  {
    id: 'coastal-bluff-walk',
    title: 'Golden Hour Coastal Walk',
    duration: '90 min',
    setting: 'outdoors',
    settingLabel: 'Outdoors',
    status: 'upcoming',
    notes:
      'Unplugged late-afternoon walk along Lands End and the cypress bluffs with a 35mm film camera.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrALBbAO4kLnn5WE0PqoWRZi0Q6BWBrhHp8ICksN_IxHtW2GK8BPAXJHTupOicdzcIrcpuhZ0L_UwOWltVXZiVxfbML5dOeHrNt-6XlwHSPqya7ffuiSBNnfd0pyTE_64P3y2h0qmhoxYXx5jMu2nLBsVTtX3D1jCJNQ84mz1PEKwYwD_WIpBr88bd0S5cFDjxv0wdeALiOFMf4eAQ7sif3KFhewZm6XL-CJAnMXDtSSrc5FXaOtNraz6kr_PHg',
  },
  {
    id: 'sunday-film-matinee',
    title: 'Quiet Sunday Film Matinee',
    duration: '2 hr',
    setting: 'home',
    settingLabel: 'At Home',
    status: 'upcoming',
    notes:
      'Dim the study lights, silence notifications, and watch a criterion-era feature straight through with handwritten notes afterward.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAfwB83KqULqvQEPr5zBeL6o6xwQr9p9AsjibOeyNdafp1j30zIB0y0rxurv9SIjBxeif-g7Rm4LbMCTUIdAeeyrOV5dDs8sR4SYiYl7gqfgewrUryjJvDYIKc97WQjBIPrRkHRJAX8vzkJUxo_k9tdrQirtejYRRYnWavnJ4o4Fs3e3jV_R8v74dQD8tu8pTrdYQthPrU8yZPt3fql8aIJqfTOrcscEH6RdZ6JfVvWpexUoobOTndp9IM',
  },
  {
    id: 'evening-tetsubin-tea',
    title: 'Tetsubin Evening Tea Service',
    duration: '35 min',
    setting: 'home',
    settingLabel: 'At Home',
    status: 'completed',
    notes:
      'Simmer spring water in the cast-iron kettle and steep roasted bancha alongside a hinoki candle.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB6-CozCZVf2q2Uc5SDez5VxLkcY3VsujhQTvum7WETojuO6OlKguKJf37746SmoiD7p9zUm2CXafkBs2XmUKH25rdc1qrLPU3W4-_KcIEw2XbkbYKD7dD6y71evWqTGhYXALIWCHmL5v6AmgcfrIhUN1kXe0O19uidZZ7wuB1NEL8toBqFANSO1-6O_R-dteebmhMBuurwp8-PlxrI9zVyjmx0RF4UHhwhWcF3bv6yzHdYr4CnI5OC1-0toanPWA',
  },
  {
    id: 'rangefinder-photo-walk',
    title: 'Street Photography Morning',
    duration: '75 min',
    setting: 'outdoors',
    settingLabel: 'Outdoors',
    status: 'upcoming',
    notes:
      'Load one roll of Portra 400 and wander Valencia & Mission side streets before 9 AM for clean architectural shadows.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA-emEXb4ch3I67TvrP_1lbw-zQ2zoFRVppahOr1NmlE2PX-5rBvRO18uWYWGYVOXDWQeFbAvOhpLXOXfLZUognj0GICaJlbo8QgCPmrFrYGuT9Ic94bf0owH6viIa3HyjaeJ_iIVeAB4vo-NRHAPTBC9vIOLJknSIdtHwVA87xDlC0oFNcJHvVcDlwaeCxYc-WsvTVQQmezTjuWWYCaWKsaXdpvqJ8Vv4CBhOrGfNrVMJLiiKEaZhE7AI',
  },
]
