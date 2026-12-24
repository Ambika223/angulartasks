import { NgModule } from "@angular/core";
import { TemplatedrivenformComponent } from "./shared/component/templatedrivenform/templatedrivenform.component";

import { PassdashboardComponent } from "./shared/component/passenger/passdashboard/passdashboard.component";
import { RouterModule, Routes } from "@angular/router";
import { ReactiveformComponent } from "./shared/component/reactiveform/reactiveform.component";

const routes: Routes = [
    {
        path: 'templateform',
        component: TemplatedrivenformComponent
    },
    {
        path: 'reactiveform',
        component: ReactiveformComponent

    },
    {
        path: 'services',
        component: PassdashboardComponent

    }]
@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})

export class AppRoutingModule {

}