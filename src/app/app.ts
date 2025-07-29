import { Component, signal } from '@angular/core';
import { UntypedFormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormlyForm, FormlyFormOptions, FormlyFieldConfig } from '@ngx-formly/core';
import { provideHttpClient, HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Router, RouterModule, RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Injectable({providedIn: 'root'})
export class ConfigService {
  private http = inject(HttpClient);
    constructor () { }
    public get(entity:string) {
        let REST_URL = 'http://localhost:3000/api/formly-config/' + entity;
        console.log("rest url is: " + REST_URL);
        return this.http.get<FormlyFieldConfig[]>(REST_URL);
    }
};

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [ReactiveFormsModule, FormlyForm, RouterModule],
  providers: [ConfigService, RouterLink],
})
export class AppComponent {
    constructor (private router: Router) {
        let cs = new ConfigService();
        cs.get(this.entity).subscribe(config => { this.fields = config});
    }
  form = new UntypedFormGroup({});
  model: any = { };
  options: FormlyFormOptions = { };
  fields: FormlyFieldConfig[] = [];
  entity: string = "default";
  cs: ConfigService = new ConfigService;

  onSubmit(model: any) {
      this.submit();
  }
  submit() {
      if(this.form.valid)
          alert(JSON.stringify(this.model));
      else
      alert("failed! - " + JSON.stringify(this.model));
  }
  navigateWithQuery( query:string ) {
      this.entity = query;
      this.cs.get(this.entity).subscribe(config => { this.fields = config});
      this.router.navigate(['/'], { queryParams: { entity: query}});
  }
}
