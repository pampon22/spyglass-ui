import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { environment } from '../../environments/environment';
import { environment as productionEnvironment } from '../../environments/environment.prod';
import { APIService } from './api-service.service';

describe('APIService', () => {
  let service: APIService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(APIService);
  });

  it('loads goals from the configured collection endpoint', () => {
    const http = TestBed.inject(HttpTestingController);
    service.findAll().subscribe(goals => expect(goals).toEqual([]));
    const request = http.expectOne(environment.SPYGLASS_URI);
    expect(request.request.method).toBe('GET');
    request.flush([]);
    http.verify();
  });

  it('defaults production to the same-origin API route', () => {
    expect(productionEnvironment.SPYGLASS_URI).toBe('/goal/');
  });
});
