#!/bin/bash

# Copyright (c) 2026, RTE (http://www.rte-france.com)
# See AUTHORS.txt
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# SPDX-License-Identifier: MPL-2.0
# This file is part of the OperatorFabric project.

echo USER_ID="$(id -u)" > .env
echo USER_GID="$(id -g)" >> .env
docker compose up -d
./waitForOpfabToStart.sh

echo "Loading ui menu configuration"
for attempt in $(seq 1 30); do
  source ../client/getToken.sh admin > /dev/null
  status=$(curl -s -o /dev/null -w "%{http_code}" -X POST http://localhost:2002/businessconfig/uimenu \
    -H "Authorization:Bearer $token" -F "file=@ui-menu.json;type=application/json")
  if [ "$status" = "201" ]; then
    echo "ui menu loaded"
    exit 0
  fi
  echo "ui menu load failed (http status: $status), retrying..."
  sleep 5
done
echo "Unable to load ui menu configuration"
exit 1
