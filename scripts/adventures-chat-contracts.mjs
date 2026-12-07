// Notification call contracts for Adventures+; the module version is not an activation gate.
// `shape` is the SHA-256 of the reviewed call's normalized shape (notificationCallShape),
// so builds that only rename minified names keep matching. `producer` is the enclosing
// function's name in the reviewed build and is not checked. An id listed twice accepts
// both shapes of a reworded call: since 1.2.0, #224 takes its pf2e/sf2e sentence from a variable.
// #424 (the PF2e Dailies Not Them warning) first appears in 1.3.0.
export default [
  {
    "id": 2,
    "method": "warn",
    "producer": "b",
    "shape": "66be57e603e77e12c9a24ba66aa894937e6c4f88af4006666211d8c49eb9b408"
  },
  {
    "id": 10,
    "method": "info",
    "producer": "hook",
    "shape": "607b7f08986c4e407d3f5310029fd9da8eaaa678fcff06d3257623620a87edc3"
  },
  {
    "id": 81,
    "method": "warn",
    "producer": "swap",
    "shape": "b9f52b01c931c68888c74572c2f4ee7b3b8cf628aea3a93bb8f64c61814eb759"
  },
  {
    "id": 82,
    "method": "warn",
    "producer": "swap",
    "shape": "e008cba694a05a488b6662cc8433ebc523524b967896b141142087daf63e9ef3"
  },
  {
    "id": 107,
    "method": "info",
    "producer": "hook",
    "shape": "4173482594d01aa978fc40188d1deab38c2df5a553b96df24f4028124517968e"
  },
  {
    "id": 108,
    "method": "info",
    "producer": "hook",
    "shape": "ad24b22a7111e5bae691be6617eef8acb34a230c55b17410bc1b13bebc3a567b"
  },
  {
    "id": 130,
    "method": "warn",
    "producer": "ol",
    "shape": "77f1e4cedcd34875dd65e85b0d4e6ba106848d878f2c33820a42d45de00da09c"
  },
  {
    "id": 224,
    "method": "warn",
    "producer": "Hl",
    "shape": "95db05232b871c5fef7605efd47d2a1c5f0cc98c1d366282a4cd677255459287"
  },
  {
    "id": 224,
    "method": "warn",
    "producer": "lu",
    "shape": "f4aea56e4aab69aef960aa44df43c8d58752f60e1260802acc0b21d8aaf75501"
  },
  {
    "id": 225,
    "method": "warn",
    "producer": "Hl",
    "shape": "78762e0227a75ea9bc181bcb105b795918fd41d45ecea503419a725d236fd875"
  },
  {
    "id": 229,
    "method": "warn",
    "producer": "Wl",
    "shape": "827e9322a3f1ea9bd7027dad58ed48000295ebf22f8ff942411a5068222e7fea"
  },
  {
    "id": 241,
    "method": "warn",
    "producer": "Gl",
    "shape": "69e913d6584812254f513bb700f660514f5e0372225b309eed9a611c46fd43a4"
  },
  {
    "id": 242,
    "method": "warn",
    "producer": "Gl",
    "shape": "a18814eb1f350b1ba501733e70024a618ff93c7cf858b629ae5d8cffab4c13da"
  },
  {
    "id": 258,
    "method": "warn",
    "producer": "Jl",
    "shape": "b25f28a6f68303e01cf06dcd4b4f80f5b95852648eaabe70cfde90f476e308ad"
  },
  {
    "id": 260,
    "method": "warn",
    "producer": "ou",
    "shape": "d4b2555fc7f7a2bdbd8da5c870f84db2a26681ba26b85c21258769ca0200e683"
  },
  {
    "id": 349,
    "method": "info",
    "producer": "gT",
    "shape": "442137b878f8be83aa3c1253692328ef0576a0cb913ecb4305018722c252ef01"
  },
  {
    "id": 350,
    "method": "info",
    "producer": "gT",
    "shape": "02c41784bcd4456f663d8708058a0a3332a3682eb6380b546ecceee86ac0ac83"
  },
  {
    "id": 351,
    "method": "error",
    "producer": "gT",
    "shape": "cd8059cbc9ed90f1a98f317913daa0ff7b6cc7886f8e45888817633731e2fe6e"
  },
  {
    "id": 424,
    "method": "warn",
    "producer": "LE",
    "shape": "36fda28dd6e18b9d1145b024a2a8d8eaf01b918d5d2866ed6d1464c0f207889a"
  }
];
