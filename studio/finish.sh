#!/bin/sh
# usage: sh finish.sh output.mp4   (after every sc/NN.mp4 is rendered and mix.wav exists)
set -e
ls sc/[0-9][0-9].mp4 | sort | sed "s/.*/file '&'/" > l.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i l.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.2 -ar 48000 -c:a aac -b:a 192k -movflags +faststart "$1"
ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv "$1"
