import { Component, signal } from '@angular/core';
import { UntypedFormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormlyForm, FormlyFormOptions, FormlyFieldConfig } from '@ngx-formly/core';
import { provideHttpClient, HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

@Injectable({providedIn: 'root'})
export class ConfigService {
  private http = inject(HttpClient);
    constructor () { }
    public get() {
        let REST_URL = 'http://localhost:3000/api/formly-config';
        return this.http.get<FormlyFieldConfig[]>(REST_URL);
    }
};

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [ReactiveFormsModule, FormlyForm],
  providers: [ConfigService],
})
export class AppComponent {
    constructor () {
        let cs = new ConfigService();
        cs.get().subscribe(config => { this.fields = config});
    }
  form = new UntypedFormGroup({});
  model: any = { };
  options: FormlyFormOptions = { };
  fields: FormlyFieldConfig[] = [];

  onSubmit(model: any) {
      this.submit();
  }
  submit() {
      if(this.form.valid)
          alert(JSON.stringify(this.model));
      else
      alert("failed! - " + JSON.stringify(this.model));
  }
}
