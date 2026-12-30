# ZAHED Phase 43 Content Hash & Baseline Migration — v43.0.0

## Preserved Historical Baselines (Untouched on Disk)

| File | SHA-256 |
|---|---|
| `scripts/locked-baseline-v29.json` | `4b16ef56eb7f0e0f5252c7a5230d45ec49ea0a32613c84939507ea702fe6f7d5` |
| `scripts/locked-baseline-v31.json` | `7eeb7ad2ccd69721ca71eec78d3f38a0df4da45e1d836e5086388320f1f46483` |
| `scripts/locked-baseline-v32.json` | `e5885377c91e765c396e4b13babecbdda06d00be22f8ce3afaa8fda20a924e78` |
| `scripts/locked-baseline-v33.json` | `c07759a8a17623e480405a4a0e4e2bcfb7fe3432507dc73858d308a914020a00` |
| `scripts/locked-baseline-v34.json` | `3cd054746436b438ef1c09ec7c9971953f42c86fdc29429517dbb93d06684741` |
| `scripts/locked-baseline-v35.json` | `d0f5b0961cbda8d25a119cdb95287368c2bb5f0ca6d90fb8301e31af94ae89fe` |
| `scripts/locked-baseline-v36.json` | `f6f43c5f1947a9419a114f888e5b0fa8369c438ca6ff71c86c1550e582a03883` |
| `scripts/locked-baseline-v37.json` | `a268a01687766169a16136f17f757883ac0fe94ed5d4c66b0bbe9b8d803561e7` |
| `scripts/locked-baseline-v38.json` | `6efbe7406fe937685febc9348f4ed31e70f08d11d0f2b8c1d5a0609a2ad9a53c` |
| `scripts/locked-baseline-v39.json` | `10dd726ea310220061f41db90c252ec23d7bb15519dacf8c3467a8425e50393e` |
| `scripts/locked-baseline-v40.json` | `51b591e0e9b9b0d28e706e539fed770a23e222b2be732fe9f64a3332e638a0db` |
| `scripts/locked-baseline-v41.json` | `231164fc887a23c8dfc2db53189e754a4e093eba8bfeab81706334b5ba50bee1` |

## New Phase 43 Baseline & Migration Seal

- **`scripts/locked-baseline-v43.json`:** `332` locked entries (ALL internally published articles) — `67,429` bytes — SHA-256: `e23f7dd74f2ebfe295dfbc353274df9aac85c53f3b3d3f01388fbb5e62f0b853`
- **`scripts/reauthor-migration-v43.json`:** `40` authorized migrations (`12` previously locked in v41, `28` previously unlocked) — `70,645` bytes — SHA-256: `aada9eca93d695b21a6d2d586266c639116b9745228d88280fac7b977db3c6fe`
- **Untouched verified against `.backups/phase43-v42.0.0-baseline.tar.gz`:** `292` published articles + `135` planned entries = **0 drift**.
- **Tamper detection verified:** Single-word mutation caught on `M01.B01.C01.S01.A01`, `M05.B06.C01.S01.A05`, `M06.B01.C01.S01.A01`, `M07.B01.C01.S01.A01`, and `M08.B01.C01.S01.A05`.
- **Non-false-positive metadata test verified:** Changing `updatedAt`, `relatedIds`, and `editorialNoteAr`/`En` produced **0** mismatches.

## Full 40-Entry Hash Lineage

| # | Article ID | Locked in v41 | Old SHA-256 (v42) | New SHA-256 (v43) | Kind |
|---|---|---|---|---|---|
| 1 | `M01.B01.C01.S01.A01` | NO | `52653e5b2debfba22aa371e60250478ebf2a590248a99a171e0671747d5518f7` | `eadd81b166d6bb32f053e004a949f3a73d10e32c3d7740c245b882a8dfc7c507` | prose |
| 2 | `M01.B01.C01.S01.A02` | NO | `d84b92439e69cb1251a1aa75f67e072548733fc2acfc858bd219280817fc7e1f` | `5baa6ee1d549411c72a9d44ae0e6e69965276c8e32865b27bafb562bfaffc40d` | prose |
| 3 | `M01.B01.C01.S01.A03` | NO | `1c7f134a747b5cf284b923da5e40292e35d376f420a753788c4f91c3fd13da6e` | `d84744d7284873c65905bdd8b905db31cfe54f3bccc8197cf6c498c54812604e` | prose |
| 4 | `M01.B01.C01.S01.A04` | NO | `c99577c80c303a049db348bdf3558099a023ce80f85e7025f6fea68a5c6a7c8a` | `bcc36c7cda82a14514707482abde6e866a78266a933a2e22745873aa34faf4ee` | prose |
| 5 | `M03.B02.C01.S01.A02` | NO | `9cca0fba8eb73a10b202a8a510d50fa14add8a2943c63e27c0a40a9f06f1708c` | `d38200d06dbcc043c81c5c34d0c927c0adb77cb53ec2f336ef2ec36aa7b185b8` | prose |
| 6 | `M04.B04.C01.S01.A01` | NO | `3b66d0d674f41f538203e94c03b215427cee9998418f0ab08f1b07d655c9a9be` | `d2c57401db9027523d252b1c84e2cf97f6d8c56f0660f8110f70241461f64895` | prose |
| 7 | `M05.B01.C01.S01.A01` | NO | `cb5f17887cd59db9e3f86c03e7226601edf5d82a541555e3bd1b57852e40f437` | `ce3c3d55cbacbe49053bb29eacb4bab77f098df903db3502ef40b7118d55747c` | prose |
| 8 | `M05.B02.C01.S01.A01` | NO | `e2083477c35d591407b85ff0fb1b6bbb54a80838b4b1f22bd1a9bcefd0b3816c` | `af3c33dce9d8a7f99b45fa32d0d3a2d440f041e66ac111f68e5c8058d9cb2528` | prose |
| 9 | `M05.B02.C01.S01.A04` | NO | `381877e9c53cbbfbe66254849d4d9936cb2e43a1beb4a957c507850b011ee7a0` | `c782df79435ebe77fb677b35eb20b140c65befd40d1c5c9f23b8708ab15ab5c5` | prose |
| 10 | `M05.B02.C01.S01.A06` | NO | `4f92611ae34c55596c2c5ce59e242c33f04d1a76592ec3683cc62386f3419282` | `526a75b12160c02de04893485318a1944f5a5e8a5e9a37c292492a30be7aa9c0` | prose |
| 11 | `M05.B02.C01.S01.A07` | NO | `34655b4ae8e2c41abca6bc7358b629c5d4fe9e4d4ee598aff0bc8a4f430ae65b` | `3c1f25e40416a8fc7ae5d3732a0942f3cbad3ad756043b3ae3493abf029608c7` | prose |
| 12 | `M05.B03.C01.S01.A01` | NO | `eec3343abc0f51afc64b7e2aad97b854ae528b0cde1a1f28e0b8f0e84cc56207` | `ab3ffda4a7db566cfafae4a282677ec88a1a7c5588e7d4edb24352b72cbcb164` | prose |
| 13 | `M05.B03.C01.S01.A02` | NO | `1e65926e6868a652f5e5f1d05dbc966bfdd25a70be1db307ff02d27409693c3d` | `295360c9f472c108fa78e1562e9feb52df40fcb21236999e3fd86158c8b0cf78` | prose |
| 14 | `M05.B03.C01.S01.A03` | NO | `d6639f91e039e06b3bf0b97af1798042657951a757ea66f45ddc21ec06fe6f6a` | `60c3ed5d1cc6e1ef680027874f50bf275bd27a6cad23606fdabaabcd31ba9227` | prose |
| 15 | `M05.B03.C01.S01.A05` | NO | `17542850e82d79109d94ba6ef4debdc8c13e258b578e64b986c78531de740509` | `7ef00ce553bd8169632c0cf1cb1287c9c44ef2434eec2448f74cda4aa7964b8b` | prose |
| 16 | `M05.B04.C01.S01.A01` | NO | `0c26a02fc99586d3a5bf3408bff5150aa1765e9ca28e58cb1037eb74a8a5eb05` | `2d1900fc8726ab6aa52905261006719cf268545c18395332da86bd08b897163f` | prose |
| 17 | `M05.B04.C01.S01.A02` | NO | `5dc29beef4acc3262b7fe7abc6b6919a7c31f74b9da8fc2ab2d71fdc91bbb8f5` | `f38e07093422d17972db005c2bff737184b4fc94e6f130e0ea3fa46aaf6cd762` | prose |
| 18 | `M05.B04.C01.S01.A03` | NO | `dcdf30715f274865e192292b4736d173f04b851379cd9216c1f57c27feb2ee55` | `9140ab1eb3629522febe56d8490ac9b50de8ee6603e98f254232dbf2a4cdf310` | prose |
| 19 | `M05.B04.C01.S01.A04` | NO | `b1f88b991b9c0b4b1f559f5429922ebbdedb84a4fcadb224edb6083e4850c2b8` | `3952f753f8c2fba510e1d2841ccd2ae24fbd9aa53e7f20273c187c6640e56a0f` | prose |
| 20 | `M05.B04.C01.S01.A05` | NO | `4b7e1e871122d4ed61141af5422f27580b50dbb794bd5de9433a1286a27a0331` | `f6e8d7151bf745218381efd971522a752894e49c7c8a7f53e2de3a7246cbd2a0` | prose |
| 21 | `M05.B04.C01.S01.A06` | NO | `70a6ec8eaa6fadcfa297c5518bb7092518f0e6aaca91dc0eff29f2217e9340a8` | `cd738063383b32bc67a3476a08d16a4ee978e234035ed7e19ba17a34e9f0ba7b` | prose |
| 22 | `M05.B05.C01.S01.A01` | NO | `22c6b518506920fcf9a39ef42ae9d03b9c5402031b7af0fc2a996713cd18438e` | `8d1468540e4b2a4f1d686518a44c690c2559b9115ac7a1f9f5e04f8af3caeb80` | prose |
| 23 | `M05.B05.C01.S01.A02` | NO | `ce288a74828e2faced16c2518324f279b34d2cbf148965b994d75800a4d56892` | `aa3e54ae3818ca248bb6bc7481662108cbc453510422694b70ca448f89801181` | prose |
| 24 | `M05.B05.C01.S01.A04` | NO | `b1ab0cc06b4516c7e9499f8db6dfb5feb28213f433a28687109d4188118179b6` | `027248c40cd0decea369b498bdce12a271460309be00ede646c313c8dcfc968e` | prose |
| 25 | `M05.B05.C02.S01.A01` | NO | `8c053f64a289dc188c64f200fcf1bc2c0725baa3cbedcd0be1b90d0c494cb4c3` | `73a3f479b6d14e8411b8101da21bd8f947a9451c7d45c1013334a3dfea7bbdcb` | prose |
| 26 | `M05.B06.C01.S01.A02` | NO | `7cc3119fb916ffad561fc8e662f9f42105fe38b048aae0d25b806d90651eed88` | `fce162ce5c123bf57a306a2ba20fa3daa2c634b10c1c41eaab349915e06c78bb` | prose |
| 27 | `M05.B06.C01.S01.A05` | NO | `95b2ad8d02c275f8bb9b80afa52e658fd95c48296d296b8760702ea532418f4d` | `d3283c9cd08dfa533df23a6dbcee4ed29f96900d1fbd8333bf2e6f33e88ae4db` | bullet_fix |
| 28 | `M05.B06.C02.S01.A01` | NO | `ca4e60b5a4e69f9b1f129179e01471369a040a47b4dbe017950424a2c86675c6` | `461f2a36f389d2e6ef3bfe49f8b6891860199fc095b57ed679454ea9b8c184b8` | bullet_fix |
| 29 | `M06.B01.C01.S01.A01` | YES (v41) | `a31dad9dbcd1c57d07b7d7c0779999f3e598edc16a02ed61556a68227c181f73` | `c74876521c94dd6890e11980994dbe4036a3a4bfe067150f13a696709af3401f` | refs+prose |
| 30 | `M06.B01.C01.S01.A02` | YES (v41) | `2ffa33d2c396291a58ed06823fecd91d3fb4c8fba211995c71da338e9d1515af` | `aba62feebb1e2573f41c151527783a2a4104f0d8fc087f732f12a945e71cf2a4` | refs+prose |
| 31 | `M06.B01.C01.S01.A03` | YES (v41) | `fbff293f33dee271c42bf27619f3713293f4ad74e2d731db0ddbee26662f1490` | `9e266f39d45a0df7b0773e0dfb65fc7c085f68cf31bd1a1c9347ae2b8b6cd83b` | prose |
| 32 | `M06.B01.C01.S01.A04` | YES (v41) | `b53a0e4e73545eb1b5f1aa2156c98f51337e9b1665c4ece0bd7e3a88f72dbca2` | `08312a5b2e9cffa0fcb445939d54b8abc84aee8dabe8b4de36e712733b723654` | prose |
| 33 | `M06.B02.C01.S01.A01` | YES (v41) | `22c28c08615574a0c07569ef7f61bb738d513302d9d95a659d6a69087211b05e` | `5391e5a94d64bd10225013fcf9afce740e54827a2a1ef86f7c754c0e6cad0c51` | prose |
| 34 | `M06.B02.C01.S01.A02` | YES (v41) | `16d271e895942ff5de1380a4aa99b94768bf22659ed8c5cde349960f16289bea` | `50d1d75f039c0a00b814fcd73299c13b3e148d1061175b5dbb12f8838a178bf4` | prose |
| 35 | `M06.B02.C01.S01.A03` | YES (v41) | `b8746948c428d9cb597d4d7c21cff37852a4d909af98efdc6e341c09521be84a` | `9f25191fc6977f462a0f7aa56e8dc131ce6f1c25371c48276d66c5cf2b17a5f4` | prose |
| 36 | `M06.B02.C01.S01.A04` | YES (v41) | `6c863d0a8d488438204334e9fe603bbdf2dd42a99319d5c21fa617f49843a0ac` | `8fc953425c9757273a3a7610954667d60cf917dd3c590af5420c2b003d9a93b7` | prose |
| 37 | `M06.B02.C01.S01.A05` | YES (v41) | `7c1028028f02de758ae23f5b85e6b145512b95aa0d959f7a487c3369d3955452` | `f76205f2a214f910eae43fb84c10c1a9d2708b62d53bb588ff41a7ff8d7c34f5` | prose |
| 38 | `M06.B02.C01.S01.A07` | YES (v41) | `ec838c3f9fe2e3563565906154d71a673c9fe56053fcd2a569cc90497c6e716a` | `9d0889cab698deb9fc32e969a5ac7e6661ee2efabdd2133af78a57fe87affb9d` | prose |
| 39 | `M06.B03.C01.S01.A01` | YES (v41) | `10d920f0e08a0e318fc04686788fc717e3d17ac41d34783ebbd1370dae3a9282` | `f592d83c03a5ee0bce95886fad09208223a5d0a609c053f8509a78472f1b7fb5` | prose |
| 40 | `M06.B04.C02.S01.A01` | YES (v41) | `e79da382c1ed7bedfefcb5c7928f1fb3b7266212b471018608918f6ca181b50d` | `3676ca0a61c524e5251f00b9fa2dc5b279b936a520b8653b9d2c08a00f099bce` | prose |
