import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface UserProfile {
    lastRewardTime: Time;
    coinBalance: bigint;
    name: string;
    gender: Gender;
    profilePic?: ExternalBlob;
}
export interface HeroAnnouncement {
    pyqBanner: boolean;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type Time = bigint;
export interface QuizQuestion {
    id: bigint;
    question: string;
    source: string;
    correctAnswer: bigint;
    author: string;
    category: string;
    options: Array<string>;
}
export interface QuizScore {
    id: bigint;
    score: bigint;
    timestamp: Time;
}
export interface AIContentStatus {
    autoUpdateNews: boolean;
    lastNewsUpdate: Time;
    autoUpdateQuizzes: boolean;
    lastQuizUpdate: Time;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface SSBArticle {
    id: bigint;
    title: string;
    content: string;
    author: string;
}
export interface CoinReward {
    id: bigint;
    timestamp: Time;
    amount: bigint;
}
export interface PYQ {
    id: bigint;
    subject: string;
    file: ExternalBlob;
    year: bigint;
    fileSize: bigint;
    timestamp: Time;
    downloads: bigint;
}
export interface DefenseNewsItem {
    id: bigint;
    title: string;
    source: string;
    summary: string;
    timestamp: Time;
    category: string;
    image?: ExternalBlob;
}
export interface CurrentAffair {
    id: bigint;
    title: string;
    content: string;
    source: string;
    date: Time;
    author: string;
    category: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface Review {
    id: bigint;
    userId: Principal;
    comment?: string;
    timestamp: Time;
    rating: bigint;
}
export enum ExtendedRole {
    admin = "admin",
    user = "user",
    subAdmin = "subAdmin",
    guest = "guest"
}
export enum Gender {
    other = "other",
    female = "female",
    male = "male"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAIContentToQueue(content: string): Promise<void>;
    addCoinReward(amount: bigint): Promise<void>;
    addCurrentAffair(title: string, content: string, category: string, source: string, author: string): Promise<void>;
    addDefenseNews(title: string, summary: string, category: string, image: ExternalBlob | null, source: string): Promise<void>;
    addQuizQuestion(question: string, options: Array<string>, correctAnswer: bigint, category: string, source: string, creator: string): Promise<void>;
    addSSBArticle(title: string, content: string, author: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignSubAdminRole(user: Principal): Promise<void>;
    checkHeroAnnouncement(): Promise<HeroAnnouncement>;
    clearContentQueue(): Promise<void>;
    deleteCurrentAffair(id: bigint): Promise<void>;
    deleteDefenseNews(id: bigint): Promise<void>;
    deletePYQ(id: bigint): Promise<void>;
    deleteQuizQuestion(id: bigint): Promise<void>;
    deleteReview(id: bigint): Promise<void>;
    deleteSSBArticle(id: bigint): Promise<void>;
    downloadPYQ(id: bigint): Promise<ExternalBlob>;
    getAIContentStatus(): Promise<AIContentStatus>;
    getAllPYQDownloadStats(): Promise<Array<[bigint, bigint]>>;
    getAllPYQs(): Promise<Array<PYQ>>;
    getAllUserCoinBalances(): Promise<Array<[Principal, bigint]>>;
    getAllUserScores(): Promise<Array<[Principal, Array<QuizScore>]>>;
    getAverageRating(): Promise<number>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCoinBalance(): Promise<bigint>;
    getContentQueue(): Promise<Array<string>>;
    getCurrentAffairs(): Promise<Array<CurrentAffair>>;
    getDefenseNewsByCategory(category: string): Promise<Array<DefenseNewsItem>>;
    getDefenseNewsCount(): Promise<bigint>;
    getDefenseNewsItem(id: bigint): Promise<DefenseNewsItem | null>;
    getExtendedRole(): Promise<ExtendedRole>;
    getLastRewardTime(): Promise<Time>;
    getLatestDefenseNews(count: bigint): Promise<Array<DefenseNewsItem>>;
    getMyQuizScores(): Promise<Array<QuizScore>>;
    getNewsFromAPI(url: string): Promise<string>;
    getPYQ(id: bigint): Promise<PYQ | null>;
    getPYQCount(): Promise<bigint>;
    getPYQDownloadStats(id: bigint): Promise<bigint | null>;
    getPYQsByYear(year: bigint): Promise<Array<PYQ>>;
    getQuizQuestionsByCategory(category: string): Promise<Array<QuizQuestion>>;
    getReviews(): Promise<Array<Review>>;
    getRewardHistory(): Promise<Array<CoinReward>>;
    getSSBArticles(): Promise<Array<SSBArticle>>;
    getSmartGreeting(): Promise<string>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listSubAdmins(): Promise<Array<Principal>>;
    removeFromContentQueue(index: bigint): Promise<void>;
    replacePYQFile(id: bigint, newFile: ExternalBlob, newFileSize: bigint): Promise<void>;
    revokeSubAdminRole(user: Principal): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveQuizScore(score: bigint): Promise<void>;
    searchPYQs(searchTerm: string): Promise<Array<PYQ>>;
    setHeroAnnouncement(announcement: HeroAnnouncement): Promise<void>;
    submitReview(rating: bigint, comment: string | null): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateAIContentStatus(status: AIContentStatus): Promise<void>;
    updatePYQMetadata(id: bigint, year: bigint, subject: string): Promise<void>;
    uploadPYQ(year: bigint, subject: string, file: ExternalBlob, fileSize: bigint): Promise<void>;
}
