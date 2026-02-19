import { Component } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase-config';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class LoginPage {

  email: string = '';
  password: string = '';

  constructor(
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  // =========================
  // LOGIN
  // =========================
  async login() {
    if (!this.email || !this.password) {
      this.showAlert("Email dan Password wajib diisi");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, this.email, this.password);
      this.showAlert("Login berhasil!");
      this.router.navigate(['/home']);
    } catch (error: any) {
      this.showAlert(this.getFirebaseError(error.code));
    }
  }

  // =========================
  // REGISTER
  // =========================
  async register() {
    if (!this.email || !this.password) {
      this.showAlert("Email dan Password wajib diisi");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, this.email, this.password);
      this.showAlert("Akun berhasil dibuat! Silakan login.");
    } catch (error: any) {
      this.showAlert(this.getFirebaseError(error.code));
    }
  }

  // =========================
  // ERROR HANDLER (BIAR DEMO KELIHATAN PRO)
  // =========================
  getFirebaseError(code: string): string {
    switch (code) {
      case 'auth/user-not-found':
        return 'User tidak ditemukan';
      case 'auth/wrong-password':
        return 'Password salah';
      case 'auth/email-already-in-use':
        return 'Email sudah terdaftar';
      case 'auth/invalid-email':
        return 'Format email tidak valid';
      case 'auth/weak-password':
        return 'Password minimal 6 karakter';
      default:
        return 'Terjadi kesalahan, coba lagi';
    }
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
