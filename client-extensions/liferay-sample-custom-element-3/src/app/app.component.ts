/**
 * SPDX-FileCopyrightText: (c) 2000 Liferay, Inc. https://liferay.com
 * SPDX-License-Identifier: LGPL-2.1-or-later OR LicenseRef-Liferay-DXP-EULA-2.0.0-2023-06
 */

import {Component, Input} from '@angular/core';

declare var Liferay: any;

@Component({
	selector: 'liferay-sample-custom-element-3',
	styleUrls: ['./app.component.css'],
	templateUrl: './app.component.html',
})
export class AppComponent {
	@Input('title') title = 'liferay-sample-custom-element-3';

  Liferay = Liferay;

  @Input('userName') userName = this.Liferay.ThemeDisplay.getUserName();

  apiURL: string = "http://localhost:8080/o/headless-admin-user/v1.0/accounts";

  ngOnInit() {
    Liferay.ThemeDisplay.fetch(this.apiURL).then()
  }

}
