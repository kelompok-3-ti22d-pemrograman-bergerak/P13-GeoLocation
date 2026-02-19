import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { Geolocation } from '@capacitor/geolocation';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { GoogleMap } from '@capacitor/google-maps';

import { addDoc, collection } from "firebase/firestore";
import { getAuth, signOut } from "firebase/auth";
import { firestore } from '../firebase-config';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule],
})
export class HomePage implements OnInit {

  @ViewChild('map', { static: false }) mapRef!: ElementRef;
  map!: GoogleMap;

  noResi: string = '';
  latitude: number = 0;
  longitude: number = 0;
  fotoPreview: string | undefined;

  auth = getAuth();

  constructor(
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  async ngOnInit() {
    await this.initMap();
  }

  // =========================
  // INIT MAP + GPS
  // =========================
  async initMap() {
    try {
      const position = await Geolocation.getCurrentPosition();

      this.latitude = position.coords.latitude;
      this.longitude = position.coords.longitude;

      this.map = await GoogleMap.create({
        id: 'kurir-map',
        element: this.mapRef.nativeElement,
        apiKey: 'AIzaSyCqJ6WGgK20pQT1ravXzYeXfSw3hA6ChBM',
        config: {
          center: {
            lat: this.latitude,
            lng: this.longitude
          },
          zoom: 17
        }
      });

      await this.map.addMarker({
        coordinate: {
          lat: this.latitude,
          lng: this.longitude
        },
        title: 'Lokasi Kurir'
      });

    } catch (error) {
      console.error('Error init map:', error);
    }
  }

  // =========================
  // KIRIM PAKET
  // =========================
  async kirimPaket() {

    if (!this.noResi) {
      this.showAlert("No Resi wajib diisi!");
      return;
    }

    try {
      // 1️⃣ Ambil Lokasi
      const position = await Geolocation.getCurrentPosition();
      this.latitude = position.coords.latitude;
      this.longitude = position.coords.longitude;

      // 2️⃣ Ambil Foto (WAJIB Kamera)
      const image = await Camera.getPhoto({
        quality: 80,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });

      this.fotoPreview = image.webPath;

      // 3️⃣ Ambil User ID
      const user = this.auth.currentUser;

      // 4️⃣ Simpan ke Firestore
      await addDoc(collection(firestore, "pengiriman"), {
        idKurir: user?.uid,
        emailKurir: user?.email,
        noResi: this.noResi,
        latitude: this.latitude,
        longitude: this.longitude,
        foto: image.webPath,
        status: "Terkirim",
        timestamp: new Date()
      });

      this.showAlert("Pengiriman berhasil dicatat!");
      this.noResi = '';

    } catch (error) {
      console.error(error);
      this.showAlert("Terjadi kesalahan.");
    }
  }

  // =========================
  // LOGOUT
  // =========================
  async logout() {
    await signOut(this.auth);
    this.router.navigate(['/login']);
  }

  // =========================
  // ALERT
  // =========================
  async showAlert(message: string) {
    const alert = await this.alertCtrl.create({
      header: 'Informasi',
      message: message,
      buttons: ['OK']
    });
    await alert.present();
  }
}
