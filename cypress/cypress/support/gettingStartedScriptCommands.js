/* Copyright (c) 2026, RTE (http://www.rte-france.com)
 * See AUTHORS.txt
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 * This file is part of the OperatorFabric project.
 */

export class GettingStartedScriptCommands {

    deleteAllCards = function () {
        cy.task('shell', './scripts/deleteAllCards.sh');
    }

    setupPerimeterForExample = function (example) {
        cy.task('shell', 'cd ../client/example' + example + ' && ./setupPerimeter.sh perimeter.json');
    }

    setupPerimeterForExample5 = function () {
        cy.task('shell', 'cd ../client/example5 && source ../getToken.sh && ./createPerimeter.sh perimeter.json && ./putPerimeterForGroup.sh');
    }

    sendCardForExample = function (example, cardToSend) {
        cy.task('shell', 'cd ../client/example' + example + ' && ./sendCard.sh ' + cardToSend);
    }

    deleteCardForExample = function (example) {
        cy.task('shell', 'cd ../client/example' + example + ' && ./deleteCard.sh');
    }

    packageBundleForExample = function (example) {
        cy.task('shell', 'cd ../client/example' + example + ' && ./packageBundle.sh');
    }

    sendBundleForExample = function (example) {
        cy.task('shell', 'cd ../client/example' + example + ' && source ../getToken.sh && ./sendBundle.sh');
    }

    deleteBundleArchiveForExample = function (example) {
        cy.task('shell', './scripts/deleteBundleArchive.sh ' + example);
    }

    packageUpdatedBundleForExample6 = function () {
        cy.task('shell', 'cd ../client/example6 && ./packageBundle_updated.sh');
    }

    packageUpdatedBundleForExample7 = function () {
        cy.task('shell', 'cd ../client/example7 && ./packageBundle_updated.sh');
    }
}