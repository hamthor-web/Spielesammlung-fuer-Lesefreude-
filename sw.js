// Reuse existing compatible game assets directly instead of duplicating
// the entire offline package for every release. Only changed/missing files
// need new space; redundant cache entries are removed after activation.
const CACHE_NAME="lesespiele-web-offline-20261219-v10";
const PREVIOUS_CACHES=["lesespiele-web-offline-20261219-v9","lesespiele-web-offline-20261219-v8","lesespiele-web-offline-20261219-v7","lesespiele-web-offline-20261219-v6","lesespiele-web-offline-20261219-v5","lesespiele-web-offline-20261219-v4","lesespiele-web-erwachsene-links-20261219-v3","lesespiele-web-erwachsene-links-20261219-v2","lesespiele-web-erwachsene-20261219"];
const UPDATED_FILES=new Set(["./verruecktes-fussball.html","./home.html","./index.html","./native-runtime.js","./web-update.js","./web-update-1.1.35.js"]);
const PREFIX="lesen-entdecken-erzaehlen-";
const FILES=["./index.html","./home.html","./native-runtime.js","./native-runtime-1.1.30.js","./web-update.js","./web-update-1.1.35.js","./image-paths.js","./lite-policy.js","./lite-view.js","./native-layout.css","./web-install.js","./web-install.css","./manifest.webmanifest","./world-intros.js","./world-intros.css","./icon-192.png","./icon-512.png","./start-wiese.png","./kachel-wuerfeln.webp","./kachel-geschichten.webp","./kachel-verruecktes.webp","./web-update-1.1.34.js","./web-update-1.1.33.js","./web-update-1.1.32.js","./web-update-1.1.31.js","./web-update-1.1.30.js","./assets/button-sport.png","./assets/button-abenteuer.png","./assets/button-maerchen.png","./dice-owl-animation.js","./assets/eule-bildfolge.webp","./assets/eule-ast-freizeit.webp","./assets/eule-ast-maerchen.webp","./assets/maerchen-spielfeld-kutsche.png","./assets/maerchen-kutsche-frames.webp","./assets/drachen-schloss.webp","./assets/drachen-bildfolge.webp","./assets/eichhoernchen-ast.webp","./assets/eichhoernchen-frames.webp","./dice-bird-flight.js","./assets/bird-flight-atlas.png","./assets/bird-perch-sport.png","./assets/bird-perch-freizeit.png","./impressum.html","./world-intros/crazy-02.webp","./world-intros/stories-10.webp","./world-intros/stories-03.webp","./world-intros/dice-11.webp","./world-intros/dice-10.webp","./world-intros/dice-02.webp","./world-intros/crazy-04.webp","./world-intros/dice-03.webp","./world-intros/crazy-09.webp","./world-intros/stories-08.webp","./world-intros/stories-01.webp","./world-intros/crazy-03.webp","./world-intros/dice-07.webp","./world-intros/crazy-07.webp","./world-intros/stories-09.webp","./world-intros/crazy-01.webp","./world-intros/stories-05.webp","./world-intros/dice-00.webp","./world-intros/dice-01.webp","./world-intros/dice-09.webp","./world-intros/crazy-11.webp","./world-intros/crazy-05.webp","./world-intros/stories-00.webp","./world-intros/dice-06.webp","./world-intros/stories-02.webp","./world-intros/crazy-10.webp","./world-intros/stories-07.webp","./world-intros/dice-05.webp","./world-intros/crazy-08.webp","./world-intros/crazy-06.webp","./world-intros/stories-06.webp","./world-intros/stories-11.webp","./world-intros/stories-04.webp","./world-intros/crazy-00.webp","./world-intros/dice-08.webp","./world-intros/dice-04.webp","./assets/0191b5f3886707f71b05d8be80ef4d1e036ad26cc5a5fe50660100e5077bbf14.jpg","./assets/06a1618aed4cf898a1b2e1773f9cca12f7867d11fc2a98e5b219b44ca94753e4.jpg","./assets/0792f825a1bc3af7c97d1a5840e4863b0313b11d592a432ffef5637137568a28.jpg","./assets/07ae973cdd95ca748b1b3e8cad5a465285553711814d253329c65a8eea0f107a.webp","./assets/07b0b711fde8bbeeac7fee069db68d71ee7df522374db4bf7efc01ec78525803.jpg","./assets/08d2b44c2a00f3205ad9c4b414db36ade7ee4763cc70b6cb1cea7c19439b6942.jpg","./assets/09879e9842009f585ad11701e312ff786e8352d255ad329883fdd705ffbb3c5b.jpg","./assets/0989c21ee43f30541582b1854f1d87597fe458a44ece6ee1e4a79994a63a601a.jpg","./assets/09f8f692c00e1a888ee95e2ab1995365a7087205ac5c970ebe6b7cef09283304.jpg","./assets/0a6108afce2224e5fe3c2e4d6e1e0136434e7d762a6caa544d32634eacc3b617.jpg","./assets/0b9e0b0327d577f758f35f64c0b0e66349e3326bf653667a24577f6eaae112f5.jpg","./assets/0bda89c7f5d1f7cf495889cad017faa4baa6e217dc4617e6a433c94642d6c6b7.jpg","./assets/0ca2f1724b44f551cbc459650ef0bbcd75625cad935fbaa7b85488036400ffb6.jpg","./assets/0d5081da96b30c9a1cc2432a6c0246da7dbefb43d65c8ecf4e23e70a63d438eb.jpg","./assets/0fb9378aaa9674878cebd1c0cedb7e4666986827d5a7b72b26eab4f49788cf3e.webp","./assets/106d3d57dc4c27b3560799d369df9f0e876b6ccbf4b7bc58023d01899af27a7e.jpg","./assets/10cc50280d8e7f057b8a32ae294384d6ea17b1e7f4bbfc75f760d8fd0e5b67ba.jpg","./assets/1144fd182193ab4ca1cafbae616f551023fc8431c5a24a020afad5943374741c.jpg","./assets/11aa7578734e44d9c7b23db0a4ff34ea8c3c59088075b12aa8b94d5d77773a87.jpg","./assets/12f9b8e6e8d2c237afec859f3b8de8abc52a60efba1c269b77b2b7c42ebef484.jpg","./assets/13037ed5a54fa9e94f78ba6faf6229e6f75b03f986a14bd6be0cd8f699455e82.jpg","./assets/1391dadfda6e2690106017007977206a03acf9a9b6fc7fa744de6cefa4b5bcfd.jpg","./assets/167377f3ae1d71017af6a3ef5621e823a10f5c6a93b8a29949e4ce780d93dab2.jpg","./assets/16974ec45277e7ec14febd687427fa17cdd8a01d5c407ad4d8c593ccc8519644.jpg","./assets/1701ed3760fd09897f8e46ff676a4c6dc0432266554d1fb63e73ed96cb59aa3f.jpg","./assets/176a73ac02c062f5a6e3c856a5fb494622096e593389404f14e87f4f9722060c.jpg","./assets/17ae10ee7e1479d9babf7594f94de6417374e3ecdd1ca811242862e41cb37a6b.jpg","./assets/188545afc89d7e1b8329eba611c33aedfafd389c8b656d56236742e20eb8ba09.jpg","./assets/1ad69626aaa44a773f42b3937947726d2e1f6826546b99257715a3c36303138c.jpg","./assets/1ad99628f80ffb029c998b0faf684dde05914d209e060222a378d3493eb1880a.jpg","./assets/1b5fddcf50444cf9612bcf3ef9b54fb58c2f9d953148eb91a192d7f76e10a13a.jpg","./assets/21599493419a0f31804c0068e28197d79dfbea3d099bb8a7c2b276e5c2927049.jpg","./assets/21f56c23f01912313b667618a5146e7bff281aded326ccad39c398eb06c16b29.jpg","./assets/229896978d6b8d4f969aa21381cbbcfcbe2a7986ac237a3f3f6c0325667ed481.jpg","./assets/231bd4bf817a52bb100c6bd1dfb4cf20ec7e864573585444d1167f9e87cd75df.webp","./assets/236663180f0605d1c9331ef79464db745aa4fde9303f6ae38504e9d060a2f647.jpg","./assets/238911bb82dbc9148250c0dbe9fa505d63eff8c2df43b34c54663b89e566dc83.jpg","./assets/269ff9b8f576b2b99f6ef3fbad03f6d9f91106bbfc9281e5dedc162e60ffe3a5.jpg","./assets/29c4cd406d2209a6fafde70a371e0c86ebc816821879831dfae38ce7db089620.jpg","./assets/2b00066a25f54312623ce5bb5d0252291a16bc63425013b7d1a605fa3655002b.jpg","./assets/2cb7739a24edc52b9dbe29eea97df1061eb276bd50c2b93460414df6f804ce04.webp","./assets/2d29611cae6ca6cd372941744e79cf25f5ed85e4276c569ca9b548c1fd248ca1.jpg","./assets/2d51eb242e9b66b619d8e38d24ba10d112e0569bd53a37f81b153f9116438247.jpg","./assets/2db4178d994629e40123793297c0b6b09e580446713e1697dac746d3ae0fe22f.webp","./assets/2e42b090d8d72a66cb7032a40b9d1738efb1bb92f8633cd2ce02f27e4ac50733.jpg","./assets/2e448208a17fb73423f9ea10097477857715a0e3b42618f7e26637fa89810617.jpg","./assets/2e8f4e915c61b569d29f8040d3001e3e92f69d105e085838c20a10db1b6d9b37.jpg","./assets/2eba6e5c6e744c604b518bc6054d1bab494b7310a38a36958ab69cd8aae0c43b.jpg","./assets/2f945f420f3c06814aa89eed9b2abd66bfc05756e07be764aa566a17cea07a34.webp","./assets/31890bc96624da592319018b3ab3d1935a95957379d03c920e8e0bd25337ce44.jpg","./assets/32e867d3e600a2982b9e78668270481d8216659d1fd2e776080dd64761f3d85c.jpg","./assets/347f06a1d8de24550b4318e075bcbbe4fad0631889e4b5b578d4fa99f3c87519.webp","./assets/39370cabf99fb30bd5dc2846ae91449b5bafb5f9a44a1d08509014b3f5804756.jpg","./assets/3b762a7f901652c7e482363d63626b7e1066154c22c980ba515cdea80bb51940.jpg","./assets/3bbd8ce3429f05023a3e302aac41c5e9aa06af29f46fe79e227b874d7737bbc2.jpg","./assets/3bc1121e3bd767f6d26b4af5ae28ef87a269090c68a099330b744870c63d6aa6.jpg","./assets/3ccc8285fa1542ca28c0d10c1ec1fa02fe69a2e3828699ede4f05e471a45c9c3.jpg","./assets/3d1b94edcf2b5763cc934313e087be929d728f6eb4a3fc0758e97a2efbe07fa1.jpg","./assets/3ec7b4b2995c3c6766832adfcfcb1cc6b395c5eb29c51519ad056550b33b9f6b.jpg","./assets/3f6749eabb1a4d2dd5b53434f7dd164306be448ae3a36f8ba44346c744ac9c03.jpg","./assets/3f8ffbf75f4c12ce069f49088419bd604b323ed0f28608c1ce04dfc01b90b893.webp","./assets/402dfd315c546c92867050d0b95f1e2a2189b036ad0cb730bb25b413693f71af.jpg","./assets/40a607098e1c04ea5c52afb17f849a829561a63e2a76ffc212857da43e814c2a.jpg","./assets/41c624b10750ca0eed7965bdb3c112792e44a86683a336e366fdd9d185605d34.jpg","./assets/42b5598de32282460dd63291b57647f64bcf31107d12a0b6cf60920ba8764fbd.jpg","./assets/42ff7912928bb545270c223fedcb69fb84164935942a56e75a0ab3bffc4698d7.jpg","./assets/4360ec7f7d298f7eeb41e9e37a836ee0c25456350c2314fc81e8bce4b45a3503.jpg","./assets/4418bff6126b6bfad76ac43751b121e1bd31a3db66006eba2000f6ab12c1ce58.jpg","./assets/449d72c87140c24eacbaea7b36dc0ad3831524291ac09a1fd2a96619c88b14fc.jpg","./assets/44a3a17cf27fd3e7027878b2510ca41ebe36acc161b06769891a00511d83e84d.jpg","./assets/455dbd1fb8b3613b315a7b927b775bf2e5e2bbfd428bee8b4fa5e5d4ff212e3b.jpg","./assets/4607097f2b9275c0756364be845df1e7a9a83da910c7127ad8047fa3e478dbed.jpg","./assets/47f10aed3b18437ce86bccc91c3d2fa12e21f2738a9030ccae16857d09cf92bb.jpg","./assets/480dd42365eb72fb05f6cdf15f8bbf2f819f5cf35d42990fc6e5511c413c1385.jpg","./assets/48b4ae920a34d78c98e1d7879f165e8212705792752bd00560680b1e9720b4e9.jpg","./assets/4c4459f26df2bfbb30338bf565f3121ff8160d913e72506b031aabc4c01b425f.jpg","./assets/4cf03a096413f5d486b602fece528729dde277f129bf9efd3299b5a1cc36d203.jpg","./assets/4e2ab99552146c4cdfc63fe1e3d5cfe39a33fee4cf92652f8c2cfe6a4371e9a4.jpg","./assets/4eab82ae669b942dab97eea1183832c17264be647efffa3b52771733f6742531.jpg","./assets/4f947383525dc75aba6577838dca54c6f201405730f04031ceffe2487b8eca95.jpg","./assets/4fc8570957c5d696ec21a12676dde772da251f746e920fab6cb55b6ab1ce7bc8.jpg","./assets/51674b0fb17246f78aad352291d0e71195ef4d8e5ec1d0da9cedbc6f2313d181.jpg","./assets/52967e63d7ed421d712577bcc03badadb2972822af3425c03efc6e1226ed2b07.jpg","./assets/5404f021646ee42029f7d8ca72f8039916734cbfd4669d4f597134454b7e634b.jpg","./assets/54bed8bb1760aacc8a15d5f77daa4d91338fc634fab6c75263401d58f8b00f6e.jpg","./assets/54c82a181eed638f251e88ac4c8b4a4a5c98d1dbbee718d778c0d72e54417759.jpg","./assets/552472c7c32f29b78cbfb7ce23fdfb42ff1746adfd490e019cfb57f6218a5c5c.jpg","./assets/552a8d728cb11add15c233177974b04d6e99a2d3f2144a525f12956377719a2a.jpg","./assets/553cddee15992c6232a1d90ed9540ef58fb456284f4b87904c814125fdb19a43.jpg","./assets/571a06846244fa9fd838f4214f1e1bdcef1e1c08b2936c2557975802fa6a10c8.jpg","./assets/579341a482b079e810740cb466c4355205c9d6cf48ac1bbb5faa4458393ef89e.jpg","./assets/5a57bb87765562df3c262d03a3672142f804c7b7adc68f6174dba352a20e94e3.jpg","./assets/5b4fa26353d133c06b08d9a5f7ef320d335d13cc2c2aa485479ebff432088a99.webp","./assets/5cf4394747c71bf84059162109fa58923d08a1fda2f1cf1552d11b3704b36b8b.jpg","./assets/5dc1609610990ed15b589e4d22b571a4471f8a893c4492ee2d5a9df90e415924.jpg","./assets/5e0437e6596630c160322ab7b491a7a72b2301d7d81e7bacc4fe02f947825fb4.webp","./assets/5fb26bdcda5b031c5a933bf1e686ea224f851dd40613786569199acc2de4fa06.jpg","./assets/60654d33dbbfe8788942644f051e002a6cc3576cdf8d76ea48983fb8ca20fcda.jpg","./assets/6287d877562d85d45e4ed0d81f58a1c269037ec93a076dfb1fa29113576767f5.jpg","./assets/638cf4272c17799f356e432bdc09b0d3825c806cb09bb468ae7984b89030db82.jpg","./assets/645ab4023deed5047c6c09bc656e64bc824ce577f500c15771732969611b9177.jpg","./assets/64e489b4fdb93417cb4d245487647728b35340b1c63c8fc030cb1e6ee8d9734a.jpg","./assets/66fa981424cff53beb5de19508ac809e9b7f88061d67e89900a647a6b76edd39.jpg","./assets/684937a2822a2647abd0f8e38d69ff077c706ccfc9788273b12e675cfb35dd95.jpg","./assets/6b598412ea613fad7ebc227fde8875f781caca696066319a2d38e796e94cd148.jpg","./assets/6e649177894892aca4439866953e8cbdac64757a050bb790b1ce8e5aa87b2d5a.jpg","./assets/6eb183b791a4374d2ed78f178e7b7ef1fe565a50c18cc91bd1cae84b73ce8152.jpg","./assets/6ece78bebeb91845b9b8d36362b1480027a809437ceb9fd18c9fdd60c6fa90e8.jpg","./assets/6f4e4891140318932c377cc01452ffc9d6a0050a30cccfb1f35a838e897f0b7b.jpg","./assets/6ffe783c2c560f9d0151645ce88f41db683ef90f511bd82daa248acc30b73508.jpg","./assets/70b0fa0461c67924e145b4de400b2a8a4e61508eedf66045d7ddc503c0502453.jpg","./assets/70d783bb73cd985b608a34bc47936e175f42706c18d51fc8146faaa6ee07a3e2.jpg","./assets/7180776554feac722804bfd2c1dbb8829188c201a0539955a9e585f199ca481f.jpg","./assets/72768cb5e3c093d8dabc53b238f7a9cba85fbba52541dc8987c01df7e7639037.jpg","./assets/72da226c0a22f7fad7c55912e99a78b13a64a070ca8130d2249799968b242e1e.jpg","./assets/775aa201a50aa3fcd1fe331b0ef0abcc2e04b2dac37624c94b068071fcd390c8.jpg","./assets/788ad9f126468384c64e364fb31c486c0abfc57931d7ad0571d605a404284e3f.jpg","./assets/7909b2308cae1da509240fb0a6a080da76217269fa55fa17048e6b0045930f84.jpg","./assets/7959d4768c284be0f428198389b2e58f0fac99c7a6199302424c3d9e8ac6c563.jpg","./assets/7a62654679a1480fb41ac5b58d87fbbf2c95b01f13cd953725f6ae8e8675743f.jpg","./assets/7ab90e14a060dbc4330dd385a0848e647b5694564ffb9309c7f6e131cc569406.webp","./assets/7bcc880821da9f5f7ac99aa5dd6f9a0eef04588130a84373af9eae0ae1016417.jpg","./assets/7c3c8b8abfddba2b3305205a7ff425f4a009695ee7a3a22a042f993426dc1779.webp","./assets/7cc8d5d6a47090dd841ee2743b1e873d8aa5a5db72fbce31149d4ecd926e30a8.jpg","./assets/7d2ffa80c0c2388d1f171f7049feae94b4efc1e679be3b68da59b48e944006a5.jpg","./assets/7d616ae644a1ca4af391518795c4b3b78833f97aaefd10d1783679af1784ad7e.jpg","./assets/7e0d27539192cb3ad13fe7e9f3e345dd2d96526ac4314977bd1056e5fa7438fb.jpg","./assets/7edcbb757a224d4248449218ec93527b6a5170910e53d8055265da59b763a389.jpg","./assets/7f44da525daa4edee1628d71c75c8c6e9f8819b8cc7319851a1e27f8523f5287.webp","./assets/7fb04581d9cd9e6489a77c25045ef7c80614e4a4dda05a4d2e807563f665ec32.webp","./assets/809ddc477edb53fa048446cf0b1b4221bfd7e2ccce606670144964eff56a2bdb.jpg","./assets/85379ff76f90aaaa45b3bb2d23301ccedf93ec2b16af40af93283466d9a8aa3b.jpg","./assets/8958aca07b1f4e9c810116341f36286b79d211ff04a6e87686f59fdb0e3297ed.jpg","./assets/89aa1971618a9e0b0c707d836f9dff248f8eecc56ff8b0583f4a669531500114.jpg","./assets/89fe370b42516d5aecec492dcbf9e9955e912ab7f74c63980da5906c898cb855.jpg","./assets/8a6102ea25616b51f5f75ace2c2e47f98cffdb750af92f8611a00d2679e4d7aa.jpg","./assets/8b20b1ac67bd2c59a217a31dd808a4495a252a1d288c28ecfaf5b542ab042b6a.jpg","./assets/8c6bb6720bbfa9bd11bcd0a8ba378e90f3737a3d3eb7a30087d40a42f3b865c7.jpg","./assets/8f442634ae301b53203748762959912d37b81ebd80334c99dfb2354337b94e2a.jpg","./assets/90c5514bdb96dadb4b95f0dc7e95d6b31cc81745bac481e0ec0b83cbbd3a04a2.jpg","./assets/914cb975258d8d92790927972476d1fb471e1df5aeb2766114356b46c9feb814.jpg","./assets/917117dfb21e72426c1627cf104f8ca177b38cd93ed81001985800176cb75473.jpg","./assets/935d60af67affe15565a090c7333acbcfef116423fcfbc07e0de06e00f4e8a08.jpg","./assets/93b52e95245e1104e6a0f99a7d9a2a752de3855635da531983daae001f2706f4.jpg","./assets/9454605c5406a87cd2cfa04641ebe46dd9519ba2f6dcbf039150855bd6016f4a.webp","./assets/947e8d0ccea3ee87593ad188bb7102da29208dbb1deadc0c1272157e0bb8a313.jpg","./assets/94e5e933b937937e14810b0d80e3406dca8e33a4940e30a857336b1f383c9c88.jpg","./assets/96ded882137439f72b1f5c71a3de51ad2717b10ea2d1e43992bd243f564976c9.jpg","./assets/99a0a221e321e5c3883778080015be8e08997f7d28a63bdab181a94fbc436cbc.jpg","./assets/9af5195d35db6262f379825069737776d9c92647ffc749c55b8be4531a73aed2.jpg","./assets/9bb41d0bab4fb8762b49b4665ebfb3cde06f80a0046bcf740f9acf7e74a48245.jpg","./assets/9c576e9223e766bb5e1e3f63b574343fbb2175af959b23ae352b44e598ec2f14.jpg","./assets/9d3ad8322aab8f414eb031eb7260c07e93e8e48fc4da75188580d2b60a0b7ba1.jpg","./assets/9d7041fcac85bb9bfd1109a497773ba6fc02fb97a45c15c8e71b6b529a214349.webp","./assets/9e2db7b4263d6c9dc278481f6d28a3abee2888264ce30f38776414d35d31a725.webp","./assets/9e5187897d20f2ecf4a52c4a958dac8bb5201855aa0dae41e4123ef8066e6086.jpg","./assets/9ed9b30e137b9e4396374024c9b1320b956c4b311ff0e4ba46a30e36e987856a.jpg","./assets/9f77d9139e772ee1b44b1c4a2f56256a056586135a85a69289396b09881171b9.jpg","./assets/a0f47cd6fde3b9eee154a6f409b872b5e6002c1043702bb6e0fe361442596cfe.jpg","./assets/a46c0db37dc3bea58045afb566e54782213faf933077893cebb42b4e314c9902.jpg","./assets/a67f2f4ad88bf33452672ec608e8982dae2eba3409a349fdedaaf242fdce67d8.jpg","./assets/a6a75ab4e78c2ccba6c8fabb2650e5dc5d7fbf004d579bc20c7c86ec6bd84c0b.jpg","./assets/aa4d8910ea9a89c140d9c817722c5cd0b0fd7fb21edd94b6b1d59198961e13ba.jpg","./assets/ab4ada8040b65cd2d0c0efdaec92b023d691df51d887342c5138a862e7227043.jpg","./assets/ac51aa93add012fab381ed7fc328c9062a97124ef7ca34b40094fa9496f52e56.webp","./assets/adbbd68ab5c32edfdf805419dc5a57dc00a7bba3cbeb3bc1fadd19ffa3ea8447.jpg","./assets/adf121ac640b389cb50850e386fdf55997b02a86bde60f75eab939e22141a554.jpg","./assets/aeb60cfae00bc3e614d94fa3aea38e49f6f09933fec56ec8995006478410bd3e.webp","./assets/aeef3421a9dec1559aac68eb2dbf936eebb512cc7348bd39c3a54b17d537af12.jpg","./assets/afae5ef40115a2ae05970a794568a492e9fe6b8a05126afb0922a2f80f5d1d3d.jpg","./assets/b102c98c5f764773c5cec55b9ddf5265086fa181d64af7b9ae7f2cdbb937f863.webp","./assets/b4c2a52b02065daa19e1941fefda103fcbf080dc009f284f6876cbfb39ea92e2.jpg","./assets/b5e64f15288385007296690aae1692ab1017355bd42a4d5131c0cbca5143fa79.jpg","./assets/b8c83ac589872e44ee82f1c9e5c5dbab52072c0d1baf0ab02861eb07d1e998ba.jpg","./assets/b92711def93554d4fcf0e0d093e43b3f43b0b683a1c56d4d6ccc66b7c2a5f00f.webp","./assets/b929a884d5d2332f7402c90d7b18d5b00b95cdb95269afcc05415709f09b1d35.jpg","./assets/bb2cd2a45152ad67f5fe870bb4a9ae16062e619297d8600bd7e3642c6ce06653.jpg","./assets/bcf38ec4542f2ce3d7342d97aa78868e0cde2f16127035287e06d88691478002.webp","./assets/bedcfb63f70038af6151eba6e89c45d1c8867b0d73f3385408a935921377f83f.jpg","./assets/c08a718819f97e8741c7b763d3ff9d8781ae244bf134d106ec154361e171164c.jpg","./assets/c196102c3e80e049ed3d46d4494df81a9caddf68593b0a8aa027aa6521437f1b.jpg","./assets/c197171d3a762795cc70b77014dfad6d520996f1a4219f6639192c44b7ef643b.jpg","./assets/c33a476a6953289877367838af0a6cacaeb85ff0ee38172000a7fc007c510c9e.jpg","./assets/c4897985408cf41ec87fe46cd633fe30c2bdd2a2268fcccefdb3f8303a8e5a75.jpg","./assets/c65fbda96f6dceb1741da26752b4f08eb2ed6214cc8df769e48835b9586c3dea.webp","./assets/c704cf6543a8f3f12cf3aba6d74136e7c4a3a5926332baeb2e5cdf353e0db160.jpg","./assets/c79c244f796cbfd52c039cd065cceb540f66a2a26efeb6e536bf5c4f302cd113.jpg","./assets/cb7ae778766b48e0f7a091cc44b5af8c19a20880fa232007704b2856485bfd4e.jpg","./assets/cbb19397107b4e470f9277aef3e3ba8e066c08391bf9a9e464554422decf59e1.jpg","./assets/cc29192679f4efb038d74bf873657be0107fa4a47028c3ab9ac64c7ccc0d9953.jpg","./assets/cc2b6b433c423b30d0770cc001290e760761e069ad7dd22e07f19f6090595488.webp","./assets/cc69cd0b9cc02f0c44334f76ea1cfb4ef306206dc5b69fd15e45c1ff0677e707.webp","./assets/cc982c14772b8f67ced3f78487fe4d1cb57b5732aedd0ed13ce07c667c7f5f2a.jpg","./assets/cd8030753a81641b02cb6e5d95f82d4d900cf7d05b68b330985c9b182c9f5b75.jpg","./assets/cd9a9e4851960ca54cc6388b000bcb6204360daf0a726a9099c9fc1fee90c48d.jpg","./assets/cda1dc5e691c8da0386371fe18a7cc6ccb3c3de9c4aac6cd79a1d0a194571a67.jpg","./assets/ce8257be4590194c174e8070e08274124e7cd509aa253d589fb9890e53d5adcd.webp","./assets/d09ef7fe406021e21f8ace9f167517d08cee14810b46e42f8dfe948c7c00a180.jpg","./assets/d3da348ffac21981c8af3b0a1c61e20ca7a231c4a5c95b338529496643755e52.jpg","./assets/d3ebf819a4011f7b49f6730c9182319f2604d192098b74372a6a0cd18abb3d2a.jpg","./assets/d450630bff700892b4beb48d2672e01743afd088110a3d5de54b76421451878c.webp","./assets/d4c071f27135c46e8cfabb1b289ab9613f2e3c99904ac43400718d6e081c478c.jpg","./assets/d5e110d48eea8bc30839c4fedd6a6380c01f5c3cb22aa46502cb3368136e7628.jpg","./assets/da0cbca8b2ec44e4d4047eaede6eb6862a611bf4fe3d4a82f9ed20a9c120b7ee.jpg","./assets/da67549c6fee080921423b7304250945ff8928695b191350fabc1ced157d3ed0.jpg","./assets/dc16b5d9f93652f06a13b00add951b41de13a298bcf61fb469319affa38d168c.jpg","./assets/dcfc4d15fb5365787528980ecd370e6e1917865771b2d528841ca22af9fe4c76.jpg","./assets/e15e5e81d8d6dd0fde31d9de734070a24d6a55a79b1bfcf7805a3de178ab5465.jpg","./assets/e1bdb7ef2cad8e21de0919f280ddd2aa95b97cb35f90d6b0f736ee3eadb0d1a1.jpg","./assets/e3865d1a987a9b2a20588b39343e73ef8b2cb1d6b4176c4dfc0f9812d97ab631.webp","./assets/e5762ef1dc7da52f48b76f96762b1bc6081146b0df2ab3578e652f6bc9ca56a2.jpg","./assets/e7493fd699daedb03deac3cfa846690e0203288db25ad70bf654f3b468aecc5b.jpg","./assets/e76610711f5de7eb3ee02f74700cf4577d49950e207bc3b27a350f9adb6a07d7.webp","./assets/e78cb62fa895863ea19877fd488d2905aed2cc3ee593f6045b662dac7e95339d.jpg","./assets/e96deea4ccf67327d7c39c81e09c6dd78f69af76a0dc9c75c4b86cec1abee9bc.jpg","./assets/e98f45e650117a6055f83795273eee265dab764b878d5ff7d0445037a36aec95.jpg","./assets/eb0f31aaae5b5eac501622a814cde873d0b5e921a576a84d8464d7552f498fd7.jpg","./assets/eb45ce2dcc1e636c64afb0e0bebea12f047d6cd8c27ffa8d1b080b82f1138603.jpg","./assets/edf028919603f3a288243f03fc91a8d7c72c012e013fd29d2ffefa82dc41e5ad.jpg","./assets/ee2bc85e5bf713de91b4f143c63574d83779ffcc01c96b5786715a328190c44e.jpg","./assets/eee16dc1c5ecf25df91e474dfc7e42e7cf49d157805006370af4328e35574c9f.jpg","./assets/ef218757cf6c344008c23693b927e764ebe475f78615fd828737a83e6689257e.jpg","./assets/efb40f1277ab92c67242320d0f7fb386ad44a3ac4bb0eee3e3082728c12c305c.jpg","./assets/efd35dd708beeab2cdda09051af081c8ec0eaabf48d921fb986afbdb359986b4.webp","./assets/eff5dfc37b323991c30d6ec95558d188657043f8db7a2be4edb314a9347de079.jpg","./assets/f11aec72b6b20a18727351aa10755e1bf851948e2bea3985e0e22d6748726909.jpg","./assets/f1df1324a23c2749f25eb1cc547ccca96dc87332b17de601b47fa066976cf6c9.jpg","./assets/f52f2c06ad6f58bd101083ef17a436825f55ff8abfdb0c53ef355bf5d27dbc3a.jpg","./assets/f59a7c0ce5b62fb6f2e54aaf8b7ee5730354d1f6c013835d785332db97088f33.jpg","./assets/f5b735b5b1c1146462559e53c95cb7f8750e07756ba7946abaf8ea62aed13cc6.jpg","./assets/f74d7ae2edbf274bf981b336c67f5697ae3be59eb894319f82918167be9b530f.jpg","./assets/f872979dbe762dbbd7fa0b414d7f0cd83f875a5b7af5bc7f93315ed4bad29be0.jpg","./assets/f8807912d6a20c4e81d122859ed71c018e288c3af7ef6c33a295549430aaf164.jpg","./assets/f8cc8e315c2ea4c0f3df1b3c32a69eea5f5e8771fec7b251f80f1745bda7cb88.jpg","./assets/fa1a2dc3a5c5d8eac0813af1cc10534e683cfc645f5d44d03be837180393550b.jpg","./assets/faa8f3f5d62ca23720abe8c80170dee6538afcdfdc6c205b8a6e67edfc7ebed4.jpg","./assets/fb6e0e23a011d8871971c05fd2440b2e987d8626f8ddf6bfe2b8e35fe145ef8f.jpg","./assets/fb9a201f19904672cedf88f2f7f29c7f2489748b5689d818f74cf48e63865ff6.jpg","./assets/fe993f0bcaa93214ad3a8c3969b12147bd32d7db6f7400f6b6c50c1f7fe70579.jpg","./assets/fefdafd68ea7a0ba329e0be2195e71b337b44472c8b21422f9c85c56ae94143d.jpg","./auf-dem-fussballplatz.png","./das-verrueckte-fussballspiel.png","./datenschutz.html","./dice-rewards.js","./dice-ui.css","./dice-ui.js","./finde-den-fehler.html","./finde-den-fehler.png","./freizeit-und-abenteuer.png","./geschichten.html","./icon-192.webp","./icon-512.webp","./im-herbstpark.png","./maerchen-und-zauber.png","./native-layout.js","./paket.html","./play-licensing-LICENSE.txt","./pokal-freizeit-1.webp","./pokal-freizeit-2.webp","./pokal-freizeit-3.webp","./pokal-freizeit-4.webp","./pokal-freizeit-5.webp","./pokal-freizeit-6.webp","./pokal-freizeit-7.webp","./pokal-maerchen-1.webp","./pokal-maerchen-2.webp","./pokal-maerchen-3.webp","./pokal-maerchen-4.webp","./pokal-maerchen-5.webp","./pokal-maerchen-6.webp","./pokal-maerchen-7.webp","./pokal-sport-1.webp","./pokal-sport-2.webp","./pokal-sport-3.webp","./pokal-sport-4.webp","./pokal-sport-5.webp","./pokal-sport-6.webp","./pokal-sport-7.webp","./preview-art-sources.js","./previews.avif","./responsive-home.css","./responsive-home.js","./spieler.html","./sport-und-spiel.png","./start-hoch.avif","./start-hoch.webp","./verruecktes-fussball.html","./wuerfeln-freizeit.html","./wuerfeln-maerchen-vorschau.html","./wuerfeln-maerchen.html","./assets/rapunzel-frames.webp","./assets/rapunzel-turm.webp","./assets/ritter-dornroeschen.gif","./wuerfeln-sport-vorschau.html","./wuerfeln-sport.html"];
const CORE_FILES=["./index.html","./home.html","./native-runtime.js","./native-runtime-1.1.30.js","./web-update.js","./web-update-1.1.35.js","./image-paths.js","./lite-policy.js","./lite-view.js","./native-layout.css","./web-install.js","./web-install.css","./manifest.webmanifest","./world-intros.js","./world-intros.css","./icon-192.png","./icon-512.png","./start-wiese.png","./kachel-wuerfeln.webp","./kachel-geschichten.webp","./kachel-verruecktes.webp"];
// Only these two original PNGs have smaller, pixel-identical lossless WebP
// alternatives. The original source assets remain unchanged and accessible.
const LOSSLESS_ALTERNATIVES={
  "./assets/maerchen-spielfeld-kutsche.png":"./assets/offline-maerchen-spielfeld-kutsche.webp",
  "./assets/bird-flight-atlas.png":"./assets/offline-bird-flight-atlas.webp"
};
const BATCH_SIZE=16;
const BASE=new URL("./",self.location.href);
const FILE_SET=new Set(FILES);
const key=input=>{
  const u=new URL(typeof input==="string"?input:input.url,BASE);
  u.search="";u.hash="";
  if(u.pathname===BASE.pathname)u.pathname+="index.html";
  return u.href;
};
function describe(error){
  if(error?.name==="QuotaExceededError")return "Nicht genügend Offline-Speicher";
  if(error?.name==="AbortError")return "Zeitüberschreitung beim Download";
  return String(error?.message||error||"Unbekannter Fehler");
}
function fileError(file,error){return{file,reason:describe(error)}}
function isAppCache(name){return name.startsWith(PREFIX)||name.startsWith("lesespiele-web-")}
async function layers(includeLegacy=false){
  const names=await caches.keys();
  const compatible=[CACHE_NAME,...PREVIOUS_CACHES].filter(name=>names.includes(name));
  const legacy=includeLegacy?names.filter(name=>isAppCache(name)&&!compatible.includes(name)):[];
  return Promise.all([...compatible,...legacy].map(async name=>({name,cache:await caches.open(name)})));
}
// Some embedded browsers apply a separate, smaller CacheStorage limit.
 // Keep a scoped IndexedDB overflow for responses that cannot fit there.
const OVERFLOW_DB="lesespiele-offline-overflow:"+BASE.pathname;
let dbPromise=null,preferOverflow=false;
function overflowDB(){
  if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
    const req=indexedDB.open(OVERFLOW_DB,1);
    req.onupgradeneeded=()=>req.result.createObjectStore("files");
    req.onsuccess=()=>{req.result.onversionchange=()=>{req.result.close();dbPromise=null};resolve(req.result)};
    req.onerror=()=>{dbPromise=null;reject(req.error)};
    req.onblocked=()=>{dbPromise=null;reject(Error("Offline-Speicherdatenbank blockiert"))};
  });
  return dbPromise;
}
async function overflowRequest(mode,action){
  const db=await overflowDB();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction("files",mode);
    const req=action(tx.objectStore("files"));
    tx.oncomplete=()=>resolve(req.result);
    tx.onabort=()=>reject(tx.error||req.error||Error("Offline-Speichertransaktion abgebrochen"));
    tx.onerror=()=>reject(tx.error||req.error);
  });
}
const overflowKey=(name,url)=>name+"|"+url;
async function overflowKeys(){
  if(typeof indexedDB==="undefined")return new Set();
  try{return new Set(await overflowRequest("readonly",store=>store.getAllKeys()))}
  catch{return new Set()}
}
async function overflowGet(name,url){
  if(typeof indexedDB==="undefined")return null;
  try{
    const row=await overflowRequest("readonly",store=>store.get(overflowKey(name,url)));
    return row?new Response(row.body,{status:row.status,statusText:row.statusText,headers:row.headers}):null;
  }catch{return null}
}
async function overflowPut(url,response){
  if(typeof indexedDB==="undefined"){const error=Error("Offline-Speicher voll");error.name="QuotaExceededError";throw error}
  const row={body:await response.arrayBuffer(),status:response.status,statusText:response.statusText,headers:[...response.headers]};
  await overflowRequest("readwrite",store=>store.put(row,overflowKey(CACHE_NAME,url)));
}
async function storedKeys(cache){return new Set((await cache.keys()).map(key))}
async function missingFiles(cache){
  const current=await storedKeys(cache), compatible=new Set(),overflow=await overflowKeys();
  for(const file of FILES){
    const url=key(file);
    if(overflow.has(overflowKey(CACHE_NAME,url)))current.add(url);
    else if(PREVIOUS_CACHES.some(name=>overflow.has(overflowKey(name,url))))compatible.add(url);
  }
  for(const layer of await layers())if(layer.name!==CACHE_NAME){
    for(const url of await storedKeys(layer.cache))compatible.add(url);
  }
  return FILES.filter(file=>!current.has(key(file))&&(UPDATED_FILES.has(file)||!compatible.has(key(file))));
}
async function status(cache,errors=[]){
  const missing=await missingFiles(cache);
  return{type:"OFFLINE_STATUS",version:CACHE_NAME,completed:FILES.length-missing.length,total:FILES.length,ready:missing.length===0,errors};
}
async function publish(data){
  const windows=await self.clients.matchAll({type:"window",includeUncontrolled:true});
  for(const client of windows)if(client.url.startsWith(BASE.href))client.postMessage(data);
}
// Only remove duplicate entries in this application's URL scope. The newest
// copy is retained; unique entries, other applications and player data are untouched.
// Compatible previous caches remain readable until their last asset is superseded.
let compacting=null;
function compact(){
  if(compacting)return compacting;
  compacting=(async()=>{
    const seen=new Set();
    for(const {name,cache} of await layers(true)){
      for(const request of await cache.keys()){
        const raw=typeof request==="string"?request:request.url;
        if(!raw.startsWith(BASE.href))continue;
        const url=key(request);
        if(seen.has(url)){await cache.delete(request);continue}
        seen.add(url);
      }
      if(name!==CACHE_NAME&&(await cache.keys()).length===0)await caches.delete(name);
    }
  })().finally(()=>{compacting=null});
  return compacting;
}
// CacheStorage stores decoded network bodies. Gzip only the cache copy
// where beneficial, and restore the exact original bytes before serving it.
const PACK_HEADER="X-Lesespiele-Cache-Encoding";
const packingSupported=typeof CompressionStream==="function"&&typeof DecompressionStream==="function";
async function packResponse(response){
  if(!packingSupported||response.headers.has(PACK_HEADER))return response;
  const raw=await response.clone().arrayBuffer();
  if(raw.byteLength<1024)return response;
  const packed=await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
  if(raw.byteLength-packed.byteLength<128)return response;
  const headers=new Headers(response.headers);
  headers.delete("Content-Length");headers.delete("Content-Encoding");
  headers.set(PACK_HEADER,"gzip");
  return new Response(packed,{status:response.status,statusText:response.statusText,headers});
}
function unpackResponse(response){
  if(!packingSupported||response.headers.get(PACK_HEADER)!=="gzip")return response;
  const headers=new Headers(response.headers);
  headers.delete(PACK_HEADER);headers.delete("Content-Length");headers.delete("Content-Encoding");
  return new Response(response.body.pipeThrough(new DecompressionStream("gzip")),{status:response.status,statusText:response.statusText,headers});
}
let repacked=false;
async function repack(){
  if(repacked)return;
  // Migrate only this game's existing manifest entries in place. Old
  // unique resources are retained, and no player data is accessed.
  for(const {cache} of await layers()){
    const requests=await cache.keys();
    const relativePath=request=>"./"+new URL(key(request)).pathname.slice(BASE.pathname.length);
    requests.sort((a,b)=>Number(!!LOSSLESS_ALTERNATIVES[relativePath(b)])-Number(!!LOSSLESS_ALTERNATIVES[relativePath(a)]));
    for(const request of requests){
      const raw=typeof request==="string"?request:request.url;
      if(!raw.startsWith(BASE.href))continue;
      const relative=relativePath(request);
      if(!FILE_SET.has(relative))continue;
      const original=await cache.match(request);
      if(!original||!original.headers)continue;
      let compressed;
      if(LOSSLESS_ALTERNATIVES[relative]&&original.headers.get("Content-Type")?.split(";")[0]!=="image/webp"){
        // Replace the stored original only after the smaller alternative has
        // arrived successfully, including for devices with a full older cache.
        try{compressed=await packResponse(await download(key(LOSSLESS_ALTERNATIVES[relative])))}
        catch{continue}
      }else{
        if(!packingSupported||original.headers.has(PACK_HEADER))continue;
        compressed=await packResponse(original);
      }
      if(compressed===original)continue;
      try{await cache.put(request,compressed.clone())}
      catch(error){
        if(error?.name!=="QuotaExceededError")throw error;
        // Some implementations require temporary space even on replacement.
        // The compressed copy is already in memory; restore or redownload
        // the original if writing it fails.
        const backup=original.clone();
        await cache.delete(request);
        try{await cache.put(request,compressed)}
        catch(writeError){
          await cache.put(request,backup).catch(()=>{});
          preferOverflow=true;
          continue;
        }
      }
    }
  }
  repacked=true;
}
async function download(url){
  let last;
  for(let attempt=0;attempt<3;attempt++){
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),30000);
    try{
      const response=await fetch(url,{cache:"reload",signal:controller.signal});
      if(response.status!==200)throw Error("HTTP "+response.status);
      return response;
    }catch(error){last=error}
    finally{clearTimeout(timer)}
    if(attempt<2)await new Promise(resolve=>setTimeout(resolve,300*(attempt+1)));
  }
  throw last;
}

async function putFile(cache,file,previous){
  const url=key(file);
  if(await cache.match(url)||await overflowGet(CACHE_NAME,url))return;
  if(!UPDATED_FILES.has(file)){
    for(const old of previous)if(await old.cache.match(url))return;
    for(const name of PREVIOUS_CACHES)if(await overflowGet(name,url))return;
  }
  const response=await packResponse(await download(key(LOSSLESS_ALTERNATIVES[file]||file)));
  if(!preferOverflow){
    try{await cache.put(url,typeof indexedDB==="undefined"?response:response.clone());return}
    catch(error){if(error?.name!=="QuotaExceededError")throw error;preferOverflow=true}
  }
  await overflowPut(url,response);
}
async function fill(cache,files,previous){
  const errors=[];let next=0,quota=false;
  async function run(){
    while(!quota&&next<files.length){
      const file=files[next++];
      try{await putFile(cache,file,previous)}
      catch(error){errors.push(fileError(file,error));if(error?.name==="QuotaExceededError")quota=true}
    }
  }
  await Promise.all(Array.from({length:Math.min(4,files.length)},run));
  return errors;
}
// Do not require extra storage before the new worker can compact old caches.
// The old shell remains available as an offline fallback until the new shell
// is cached. Readiness is still measured against every current package file.
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  await self.clients.claim();
  try{
    await compact();
    const info=await status(await caches.open(CACHE_NAME));
    await publish(info);
  }catch(error){await publish({type:"OFFLINE_ERROR",version:CACHE_NAME,phase:"storage",reason:describe(error)}).catch(()=>{})}
})()));
let batch=null;
function prepare(){
  if(batch)return batch;
  batch=(async()=>{
    await compact();
    await repack();
    const cache=await caches.open(CACHE_NAME);
    const next=(await missingFiles(cache)).slice(0,BATCH_SIZE);
    const errors=await fill(cache,next,(await layers()).filter(x=>x.name!==CACHE_NAME));
    await compact();
    return status(cache,errors);
  })().finally(()=>{batch=null});
  return batch;
}
self.addEventListener("message",event=>{
  const type=event.data?.type;
  if(type==="OFFLINE_STATUS"||type==="OFFLINE_PREPARE"){
    event.waitUntil((async()=>{
      try{
        const info=type==="OFFLINE_PREPARE"?await prepare():await status(await caches.open(CACHE_NAME));
        event.source?.postMessage(info);
      }catch(error){
        event.source?.postMessage({type:"OFFLINE_ERROR",version:CACHE_NAME,phase:"download",reason:describe(error)});
      }
    })());
  }
  if(type==="SKIP_WAITING")event.waitUntil(self.skipWaiting());
});
self.addEventListener("fetch",event=>{
  const u=new URL(event.request.url);
  if(event.request.method!=="GET"||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname)||u.pathname===self.location.pathname)return;
  event.respondWith((async()=>{
    const requestKey=key(event.request);
    const cache=await caches.open(CACHE_NAME);
    const hit=await cache.match(requestKey);
    if(hit)return unpackResponse(hit);
    const overflowHit=await overflowGet(CACHE_NAME,requestKey);
    if(overflowHit)return unpackResponse(overflowHit);
    const relative="./"+new URL(requestKey).pathname.slice(BASE.pathname.length);
    if(FILE_SET.has(relative)&&!UPDATED_FILES.has(relative)){
      for(const old of await layers())if(old.name!==CACHE_NAME){
        const retained=await old.cache.match(requestKey);if(retained)return unpackResponse(retained);
      }
      for(const name of PREVIOUS_CACHES){const retained=await overflowGet(name,requestKey);if(retained)return unpackResponse(retained)}
    }
    try{return await fetch(event.request)}
    catch{
      // An interrupted online update must not destroy the previous offline shell.
      for(const old of await layers(true))if(old.name!==CACHE_NAME){
        const retained=await old.cache.match(requestKey);if(retained)return unpackResponse(retained);
      }
      for(const name of PREVIOUS_CACHES){const retained=await overflowGet(name,requestKey);if(retained)return unpackResponse(retained)}
      if(event.request.mode==="navigate"){
        return new Response('<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><p>Diese Datei ist offline noch nicht verfügbar. Bitte die App online öffnen und den Offline-Download abschließen.</p></html>',{status:503,headers:{"Content-Type":"text/html;charset=utf-8"}});
      }
      return Response.error();
    }
  })());
});
