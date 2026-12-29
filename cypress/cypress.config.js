/* Copyright (c) 2023-2026, RTE (http://www.rte-france.com)
 * See AUTHORS.txt
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 * This file is part of the OperatorFabric project.
 */

const { defineConfig } = require("cypress");
const { execSync } = require("child_process");

module.exports = defineConfig({
  e2e: {
    viewportWidth: 1848,
    viewportHeight: 949,
    setupNodeEvents(on, config) {
      on('task', {
        shell(command) {
          execSync(command, { stdio: 'pipe', shell: '/bin/bash', timeout: 120000 });
          return null;
        }
      });
      on('before:browser:launch', (browser = {}, launchOptions) => {
          
          // the browser width and height we want to get
          // our screenshots and videos will be of that resolution
          const width = 1920
          const height = 1080
        
          console.log('  Setting the browser window size to %d x %d', width, height)
        
          if (browser.name === 'chrome' && browser.isHeadless) {
            launchOptions.args.push(`--window-size=${width},${height}`)
        
            // force screen to be non-retina and just use our given resolution
            launchOptions.args.push('--force-device-scale-factor=1')
          }
        
          if (browser.name === 'electron' && browser.isHeadless) {
            // might not work on CI for some reason
            launchOptions.preferences.width = width
            launchOptions.preferences.height = height
          }
        
          if (browser.name === 'firefox' && browser.isHeadless) {
            launchOptions.args.push(`--width=${width}`)
            launchOptions.args.push(`--height=${height}`)
          }
        
          // IMPORTANT: return the updated browser launch options
          return launchOptions
        })
    },
  },
});
