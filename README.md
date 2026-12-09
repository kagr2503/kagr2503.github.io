# kagr2503.github.io

The developer-site root. It exists for one technical reason: AdMob reads
`app-ads.txt` from the ROOT of the developer website registered on the Play
listing, i.e. `https://kagr2503.github.io/app-ads.txt`. A copy inside another
repository is served at `/<repo>/app-ads.txt`, which AdMob does not read, so
the file is unverified and inventory is treated as unauthorised.

The policy pages stay in `game-policies`; only this root file has to live here.
