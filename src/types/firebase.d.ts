// Comprehensive Firebase type declarations for Avenra V2
// This provides the minimum types needed for our Firebase integration

declare module 'firebase/app' {
  export interface FirebaseApp {
    name: string
    options: Record<string, any>
    automaticDataCollectionEnabled: boolean
  }
  
  export interface FirebaseOptions {
    apiKey?: string
    authDomain?: string
    databaseURL?: string
    projectId?: string
    storageBucket?: string
    messagingSenderId?: string
    appId?: string
    measurementId?: string
  }

  export function initializeApp(options: FirebaseOptions, name?: string): FirebaseApp
  export function getApps(): FirebaseApp[]
  export function getApp(name?: string): FirebaseApp
}

declare module 'firebase/auth' {
  export interface Auth {
    currentUser: User | null
    app: import('firebase/app').FirebaseApp
    config: any
  }

  export interface User {
    uid: string
    email: string | null
    displayName: string | null
    photoURL: string | null
    emailVerified: boolean
    isAnonymous: boolean
    providerData: Array<{
      providerId: string
      uid: string
      displayName: string | null
      email: string | null
      phoneNumber: string | null
      photoURL: string | null
    }>
    metadata: {
      creationTime: string
      lastSignInTime: string
    }
    tenantId: string | null
    phoneNumber: string | null
    providerId: string
    refreshToken: string
  }

  export interface UserCredential {
    user: User
    providerId: string
    operationType: string
  }

  export interface AuthProvider {
    providerId: string
  }

  export interface RecaptchaVerifier {
    render(): Promise<string>
    clear(): void
  }

  export interface ConfirmationResult {
    verificationId: string
    confirm(code: string): Promise<UserCredential>
  }

  export function getAuth(app?: any): Auth
  export function signInWithEmailAndPassword(auth: Auth, email: string, password: string): Promise<UserCredential>
  export function createUserWithEmailAndPassword(auth: Auth, email: string, password: string): Promise<UserCredential>
  export function signInWithPopup(auth: Auth, provider: AuthProvider): Promise<UserCredential>
  export function signOut(auth: Auth): Promise<void>
  export function onAuthStateChanged(auth: Auth, callback: (user: User | null) => void): () => void
  export function sendEmailVerification(user: User): Promise<void>
  export function sendPasswordResetEmail(auth: Auth, email: string): Promise<void>
  export function updatePassword(user: User, password: string): Promise<void>
  export function reauthenticateWithCredential(user: User, credential: AuthCredential): Promise<UserCredential>
  export function signInWithCredential(auth: Auth, credential: AuthCredential): Promise<UserCredential>
  export function deleteUser(user: User): Promise<void>
  export function signInWithPhoneNumber(auth: Auth, phoneNumber: string, verifier: RecaptchaVerifier): Promise<ConfirmationResult>
  export function onIdTokenChanged(auth: Auth, callback: (user: User | null) => void): () => void

  export class AuthCredential {
    providerId: string
    signInMethod: string
  }

  export class EmailAuthProvider extends AuthCredential {
    static PROVIDER_ID: string
    static EMAIL_PASSWORD_SIGN_IN_METHOD: string
    static EMAIL_LINK_SIGN_IN_METHOD: string
    static credential(email: string, password: string): AuthCredential
    static credentialWithLink(email: string, emailLink: string): AuthCredential
  }

  export class GoogleAuthProvider extends AuthCredential {
    static PROVIDER_ID: string
    static credential(idToken?: string, accessToken?: string): AuthCredential
    addScope(scope: string): GoogleAuthProvider
    setCustomParameters(params: Record<string, string>): GoogleAuthProvider
  }

  export class GithubAuthProvider extends AuthCredential {
    static PROVIDER_ID: string
    static credential(token: string): AuthCredential
    addScope(scope: string): GithubAuthProvider
    setCustomParameters(params: Record<string, string>): GithubAuthProvider
  }

  export class PhoneAuthProvider extends AuthCredential {
    static PROVIDER_ID: string
    static PHONE_SIGN_IN_METHOD: string
    static credential(verificationId: string, verificationCode: string): AuthCredential
  }

  export class RecaptchaVerifier {
    constructor(container: string | HTMLElement, parameters: RecaptchaParameters, auth?: Auth)
    render(): Promise<string>
    clear(): void
  }

  export interface RecaptchaParameters {
    type?: 'image' | 'audio'
    size?: 'normal' | 'compact' | 'invisible'
    theme?: 'light' | 'dark'
    badge?: 'bottomright' | 'bottomleft' | 'inline'
    callback?: (response: string) => void
    'expired-callback'?: () => void
    'error-callback'?: (error: Error) => void
  }

  export class OAuthProvider extends AuthCredential {
    constructor(providerId: string)
    addScope(scope: string): OAuthProvider
    setCustomParameters(params: Record<string, string>): OAuthProvider
    static credential(providerId: string, credential: { idToken?: string; accessToken?: string; rawNonce?: string }): AuthCredential
  }
}

declare module 'firebase/firestore' {
  export interface Firestore {
    app: import('firebase/app').FirebaseApp
    type: string
  }

  export interface DocumentData {
    [field: string]: any
  }

  export interface DocumentSnapshot<T = DocumentData> {
    ref: DocumentReference<T>
    exists(): boolean
    data(): T | undefined
    id: string
    metadata: SnapshotMetadata
  }

  export interface QuerySnapshot<T = DocumentData> {
    docs: Array<QueryDocumentSnapshot<T>>
    size: number
    empty: boolean
    metadata: SnapshotMetadata
    forEach(callback: (doc: QueryDocumentSnapshot<T>) => void, thisArg?: any): void
  }

  export interface QueryDocumentSnapshot<T = DocumentData> extends DocumentSnapshot<T> {
    data(): T
  }

  export interface DocumentReference<T = DocumentData> {
    firestore: Firestore
    path: string
    id: string
    parent: CollectionReference<T>
  }

  export interface CollectionReference<T = DocumentData> {
    firestore: Firestore
    path: string
    id: string
    parent: DocumentReference<DocumentData> | null
  }

  export interface Query<T = DocumentData> {
    firestore: Firestore
    type: string
  }

  export interface SnapshotMetadata {
    hasPendingWrites: boolean
    fromCache: boolean
  }

  export interface Timestamp {
    seconds: number
    nanoseconds: number
    toDate(): Date
    toMillis(): number
    isEqual(other: Timestamp): boolean
  }

  export function getFirestore(app?: any): Firestore
  export function doc<T = DocumentData>(firestore: Firestore, path: string, ...pathSegments: string[]): DocumentReference<T>
  export function collection<T = DocumentData>(firestore: Firestore, path: string, ...pathSegments: string[]): CollectionReference<T>
  export function setDoc<T = DocumentData>(ref: DocumentReference<T>, data: Partial<T>, options?: SetOptions): Promise<void>
  export function getDoc<T = DocumentData>(ref: DocumentReference<T>): Promise<DocumentSnapshot<T>>
  export function updateDoc<T = DocumentData>(ref: DocumentReference<T>, data: Partial<T>): Promise<void>
  export function deleteDoc(ref: DocumentReference<any>): Promise<void>
  export function getDocs<T = DocumentData>(query: Query<T>): Promise<QuerySnapshot<T>>
  export function query<T = DocumentData>(...queryConstraints: any[]): Query<T>
  export function where(fieldPath: string | any, opStr: WhereFilterOp, value: any): any
  export function orderBy(fieldPath: string | any, directionStr?: OrderByDirection): any
  export function limit(limit: number): any
  export function startAfter(...fieldValues: any[]): any
  export function endBefore(...fieldValues: any[]): any
  export function writeBatch(db: Firestore): WriteBatch
  export function runTransaction<T>(firestore: Firestore, updateFunction: (transaction: Transaction) => Promise<T>): Promise<T>

  export class Timestamp {
    seconds: number
    nanoseconds: number
    constructor(seconds: number, nanoseconds: number)
    static fromDate(date: Date): Timestamp
    static now(): Timestamp
    toDate(): Date
    toMillis(): number
    isEqual(other: Timestamp): boolean
  }

  export interface SetOptions {
    merge?: boolean
    mergeFields?: Array<string | any>
  }

  export interface WriteBatch {
    set<T = DocumentData>(ref: DocumentReference<T>, data: Partial<T>, options?: SetOptions): WriteBatch
    update<T = DocumentData>(ref: DocumentReference<T>, data: Partial<T>): WriteBatch
    delete(ref: DocumentReference<any>): WriteBatch
    commit(): Promise<void>
  }

  export interface Transaction {
    get<T = DocumentData>(ref: DocumentReference<T>): Promise<DocumentSnapshot<T>>
    set<T = DocumentData>(ref: DocumentReference<T>, data: Partial<T>, options?: SetOptions): Transaction
    update<T = DocumentData>(ref: DocumentReference<T>, data: Partial<T>): Transaction
    delete(ref: DocumentReference<any>): Transaction
  }

  export type WhereFilterOp = '<' | '<=' | '==' | '!=' | '>=' | '>' | 'array-contains' | 'array-contains-any' | 'in' | 'not-in'
  export type OrderByDirection = 'asc' | 'desc'
}
