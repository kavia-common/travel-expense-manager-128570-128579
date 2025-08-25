#!/bin/bash
cd /home/kavia/workspace/code-generation/travel-expense-manager-128570-128579/trip_tracker_frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

