import { Injectable } from '@angular/core';
import { Auth, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword } from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc } from '@angular/fire/firestore';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<any>(null); 
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private auth: Auth, private firestore: Firestore) {}

  async login(email: string, password: string) {
    const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
    const user = userCredential.user;

    // 🔹 Fetch role from Firestore
    const userDoc = await getDoc(doc(this.firestore, `users/${user.uid}`));
    const role = userDoc.exists() ? userDoc.data()?.['role'] : null;

    const userData = { uid: user.uid, email: user.email, role };
    this.currentUserSubject.next(userData); // store in BehaviorSubject

    return userData;
  }

  async signup(email: string, password: string) {
    const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
    const user = userCredential.user;

    // 🔹 Create Firestore document with default role
    await setDoc(doc(this.firestore, `users/${user.uid}`), {
      email: user.email,
      role: 'user'
    });

    const userData = { uid: user.uid, email: user.email, role: 'user' };
    this.currentUserSubject.next(userData);

    return userData;
  }

  logout() {
    this.currentUserSubject.next(null);
    return signOut(this.auth);
  }

  async getCurrentUser(): Promise<any> {
    return this.currentUserSubject.value; // now contains uid, email, role
  }
}
