[![make.fun bounty](https://make.fun/badge/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268.svg)](https://make.fun/bounty/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268)
[![rank](https://make.fun/badge/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268/86898901/coffee-machine-monday-excuse/rank.svg)](https://make.fun/bounty/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268)
[![reward](https://make.fun/badge/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268/86898901/coffee-machine-monday-excuse/reward.svg)](https://make.fun/bounty/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268)

# The coffee machine's Monday excuse

> It's Monday. I've brewed my first cup nine times. You people keep catching it in mugs.

For this make.fun bounty, the machine gets to tell its side of the story. As far as it's concerned, everyone in line has been stealing its breakfast.

## Run and test

Use Node.js 22. No dependencies or network access are needed.

```sh
OUTPUT_DIR=./output node main.ts
node --test tests/
```

The program prints the line and saves it to `entry.txt` in `OUTPUT_DIR`, which defaults to `/output`. The test uses a temporary directory and checks the line count, length, trailing newline, and agreement between the file and stdout.
