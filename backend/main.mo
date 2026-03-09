import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import OutCall "http-outcalls/outcall";



actor {
  include MixinStorage();
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  public type ExtendedRole = {
    #admin;
    #subAdmin;
    #user;
    #guest;
  };

  public type Gender = {
    #male;
    #female;
    #other;
  };

  public type UserProfile = {
    name : Text;
    gender : Gender;
    profilePic : ?Storage.ExternalBlob;
    coinBalance : Nat;
    lastRewardTime : Time.Time;
  };

  public type CoinReward = {
    id : Nat;
    amount : Nat;
    timestamp : Time.Time;
  };

  public type CurrentAffair = {
    id : Nat;
    date : Time.Time;
    title : Text;
    content : Text;
    category : Text;
    source : Text;
    author : Text;
  };

  public type QuizQuestion = {
    id : Nat;
    question : Text;
    options : [Text];
    correctAnswer : Nat;
    category : Text;
    source : Text;
    author : Text;
  };

  public type SSBArticle = {
    id : Nat;
    title : Text;
    content : Text;
    author : Text;
  };

  public type QuizScore = {
    id : Nat;
    score : Nat;
    timestamp : Time.Time;
  };

  public type DefenseNewsItem = {
    id : Nat;
    title : Text;
    summary : Text;
    category : Text;
    image : ?Storage.ExternalBlob;
    timestamp : Time.Time;
    source : Text;
  };

  public type Review = {
    id : Nat;
    userId : Principal;
    rating : Nat;
    comment : ?Text;
    timestamp : Time.Time;
  };

  public type AIContentStatus = {
    lastNewsUpdate : Time.Time;
    lastQuizUpdate : Time.Time;
    autoUpdateNews : Bool;
    autoUpdateQuizzes : Bool;
  };

  public type AIContentManager = {
    status : AIContentStatus;
    contentQueue : List.List<Text>;
  };

  public type PYQ = {
    id : Nat;
    year : Nat;
    subject : Text;
    file : Storage.ExternalBlob;
    timestamp : Time.Time;
    downloads : Nat;
    fileSize : Nat;
  };

  public type HeroAnnouncement = {
    pyqBanner : Bool;
  };

  // State
  let userProfiles = Map.empty<Principal, UserProfile>();
  let currentAffairs = Map.empty<Nat, CurrentAffair>();
  let quizQuestions = Map.empty<Nat, QuizQuestion>();
  let ssbArticles = Map.empty<Nat, SSBArticle>();
  let userScores = Map.empty<Principal, List.List<QuizScore>>();
  let defenseNews = Map.empty<Nat, DefenseNewsItem>();
  let reviews = Map.empty<Nat, Review>();
  let coinRewards = Map.empty<Principal, List.List<CoinReward>>();
  let subAdmins = Map.empty<Principal, Bool>();
  let pyqs = Map.empty<Nat, PYQ>();
  var aiContentManager : AIContentManager = {
    status = {
      lastNewsUpdate = 0;
      lastQuizUpdate = 0;
      autoUpdateNews = true;
      autoUpdateQuizzes = true;
    };
    contentQueue = List.empty<Text>();
  };

  var nextCurrentAffairId = 0;
  var nextQuizQuestionId = 0;
  var nextSsbArticleId = 0;
  var nextQuizScoreId = 0;
  var nextNewsId = 0;
  var nextReviewId = 0;
  var nextCoinRewardId = 0;
  var nextPYQId = 0;
  var heroAnnouncement : HeroAnnouncement = { pyqBanner = false };

  // Role Helper
  private func isAdminOrSubAdmin(caller : Principal) : Bool {
    AccessControl.isAdmin(accessControlState, caller) or (subAdmins.get(caller) == ?true)
  };

  public query ({ caller }) func getExtendedRole() : async ExtendedRole {
    if (AccessControl.isAdmin(accessControlState, caller)) { #admin } else if (subAdmins.get(caller) == ?true) {
      #subAdmin;
    } else if (AccessControl.hasPermission(accessControlState, caller, #user)) { #user } else {
      #guest;
    };
  };

  public query ({ caller }) func getSmartGreeting() : async Text {
    let profile = switch (userProfiles.get(caller)) {
      case (null) { null };
      case (?p) { ?p };
    };

    let greeting = switch (profile) {
      case (null) {
        "JAI HIND 🎖️ Proud Aspirant\nHow's The Josh! Warrior 💯";
      };
      case (?p) {
        let title = switch (p.gender) {
          case (#male) { "Mr." };
          case (#female) { "Ms." };
          case (#other) { "" };
        };
        "JAI HIND 🎖️ " # title # " " # p.name # "\nHow's The Josh! Warrior 💯";
      };
    };

    greeting;
  };

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    // Users can view their own profile, admins can view any profile for moderation
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile or admin can view all");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // SubAdmin Management (Admin-only)
  public shared ({ caller }) func assignSubAdminRole(user : Principal) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can assign subAdmin roles");
    };
    subAdmins.add(user, true);
  };

  public shared ({ caller }) func revokeSubAdminRole(user : Principal) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can revoke subAdmin roles");
    };
    subAdmins.remove(user);
  };

  public query ({ caller }) func listSubAdmins() : async [Principal] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list subAdmins");
    };
    subAdmins.keys().toArray<Principal>();
  };

  // Uccoins Reward System
  public shared ({ caller }) func addCoinReward(amount : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can earn coins");
    };

    let reward : CoinReward = {
      id = nextCoinRewardId;
      amount;
      timestamp = Time.now();
    };
    nextCoinRewardId += 1;

    let rewards = switch (coinRewards.get(caller)) {
      case (null) { List.empty<CoinReward>() };
      case (?existing) { existing };
    };
    rewards.add(reward);
    coinRewards.add(caller, rewards);

    let profile = switch (userProfiles.get(caller)) {
      case (null) {
        {
          name = "Unknown";
          gender = #other;
          profilePic = null;
          coinBalance = amount;
          lastRewardTime = Time.now();
        };
      };
      case (?existing) {
        {
          existing with
          coinBalance = existing.coinBalance + amount;
          lastRewardTime = Time.now();
        };
      };
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getCoinBalance() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view coin balance");
    };
    switch (userProfiles.get(caller)) {
      case (null) { 0 };
      case (?profile) { profile.coinBalance };
    };
  };

  public query ({ caller }) func getRewardHistory() : async [CoinReward] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view reward history");
    };
    switch (coinRewards.get(caller)) {
      case (null) { [] };
      case (?rewards) {
        rewards.toArray<CoinReward>();
      };
    };
  };

  public query ({ caller }) func getLastRewardTime() : async Time.Time {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view last reward time");
    };
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User profile not found") };
      case (?profile) { profile.lastRewardTime };
    };
  };

  // Admin: View all user coin balances
  public query ({ caller }) func getAllUserCoinBalances() : async [(Principal, Nat)] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all user coin balances");
    };
    let iter = userProfiles.entries();
    iter.map<((Principal, UserProfile)), (Principal, Nat)>(
      func(entry) { (entry.0, entry.1.coinBalance) }
    ).toArray<(Principal, Nat)>();
  };

  // Review System
  public shared ({ caller }) func submitReview(rating : Nat, comment : ?Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can submit reviews");
    };
    if (rating < 1 or rating > 5) { Runtime.trap("Rating must be between 1 and 5") };
    let review : Review = {
      id = nextReviewId;
      userId = caller;
      rating;
      comment;
      timestamp = Time.now();
    };
    reviews.add(nextReviewId, review);
    nextReviewId += 1;
  };

  public query func getReviews() : async [Review] {
    reviews.values().toArray<Review>();
  };

  public query func getAverageRating() : async Float {
    let totalReviews = reviews.size();
    if (totalReviews == 0) { return 0.0 };
    let sum = reviews.values().foldLeft(0, func(acc, review) { acc + review.rating });
    sum.toFloat() / totalReviews.toFloat();
  };

  public shared ({ caller }) func deleteReview(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete reviews");
    };
    switch (reviews.get(id)) {
      case (null) { Runtime.trap("Review not found") };
      case (?_) { reviews.remove(id) };
    };
  };

  // Content Fetching (Public read access)
  public query func getCurrentAffairs() : async [CurrentAffair] {
    currentAffairs.values().toArray<CurrentAffair>();
  };

  public query func getQuizQuestionsByCategory(category : Text) : async [QuizQuestion] {
    let filtered = quizQuestions.values().toArray().filter(
      func(q) { q.category == category }
    );
    filtered;
  };

  public query func getSSBArticles() : async [SSBArticle] {
    ssbArticles.values().toArray<SSBArticle>();
  };

  public query func getDefenseNewsByCategory(category : Text) : async [DefenseNewsItem] {
    let filtered = defenseNews.values().toArray().filter(
      func(news) { news.category == category }
    );
    filtered;
  };

  public query func getLatestDefenseNews(count : Nat) : async [DefenseNewsItem] {
    let sortedNews = defenseNews.values().toArray();
    sortedNews.sliceToArray(0, if (count > sortedNews.size()) { sortedNews.size() } else {
      count;
    });
  };

  public query func getDefenseNewsItem(id : Nat) : async ?DefenseNewsItem {
    defenseNews.get(id);
  };

  public query func getDefenseNewsCount() : async Nat {
    defenseNews.size();
  };

  // Content Management (Admin and SubAdmin)
  public shared ({ caller }) func addCurrentAffair(title : Text, content : Text, category : Text, source : Text, author : Text) : async () {
    if (not isAdminOrSubAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins and subAdmins can add current affairs");
    };
    let currentAffair : CurrentAffair = {
      id = nextCurrentAffairId;
      date = Time.now();
      title;
      content;
      category;
      source;
      author;
    };
    currentAffairs.add(nextCurrentAffairId, currentAffair);
    nextCurrentAffairId += 1;
  };

  public shared ({ caller }) func addQuizQuestion(question : Text, options : [Text], correctAnswer : Nat, category : Text, source : Text, creator : Text) : async () {
    if (not isAdminOrSubAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins and subAdmins can add quiz questions");
    };
    let quizQuestion : QuizQuestion = {
      id = nextQuizQuestionId;
      question;
      options;
      correctAnswer;
      category;
      source;
      author = creator;
    };
    quizQuestions.add(nextQuizQuestionId, quizQuestion);
    nextQuizQuestionId += 1;
  };

  public shared ({ caller }) func addDefenseNews(title : Text, summary : Text, category : Text, image : ?Storage.ExternalBlob, source : Text) : async () {
    if (not isAdminOrSubAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins and subAdmins can add defense news");
    };
    let newsItem : DefenseNewsItem = {
      id = nextNewsId;
      title;
      summary;
      category;
      image;
      timestamp = Time.now();
      source;
    };
    defenseNews.add(nextNewsId, newsItem);
    nextNewsId += 1;
  };

  public shared ({ caller }) func addSSBArticle(title : Text, content : Text, author : Text) : async () {
    if (not isAdminOrSubAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins and subAdmins can add SSB articles");
    };
    let article : SSBArticle = {
      id = nextSsbArticleId;
      title;
      content;
      author;
    };
    ssbArticles.add(nextSsbArticleId, article);
    nextSsbArticleId += 1;
  };

  // Content Deletion (Admin-only)
  public shared ({ caller }) func deleteCurrentAffair(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete content");
    };
    currentAffairs.remove(id);
  };

  public shared ({ caller }) func deleteQuizQuestion(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete content");
    };
    quizQuestions.remove(id);
  };

  public shared ({ caller }) func deleteDefenseNews(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete content");
    };
    defenseNews.remove(id);
  };

  public shared ({ caller }) func deleteSSBArticle(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete content");
    };
    ssbArticles.remove(id);
  };

  // AI Content Management System
  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    let { response } = input;
    var headers = List.empty<{ name : Text; value : Text }>();
    for (header in response.headers.values()) {
      if (header.name != "X-IC-Transform") {
        headers.add(header);
      };
    };
    let newResponse = {
      response with headers = headers.toArray();
    };
    newResponse;
  };

  public shared ({ caller }) func getNewsFromAPI(url : Text) : async Text {
    if (not isAdminOrSubAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins and subAdmins can fetch news from API");
    };
    await OutCall.httpGetRequest(url, [{ name = "Accept"; value = "application/json" }], transform);
  };

  public shared ({ caller }) func updateAIContentStatus(status : AIContentStatus) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update AI content status");
    };
    aiContentManager := {
      aiContentManager with
      status;
    };
  };

  public query ({ caller }) func getAIContentStatus() : async AIContentStatus {
    if (not isAdminOrSubAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins and subAdmins can view AI content status");
    };
    aiContentManager.status;
  };

  public shared ({ caller }) func addAIContentToQueue(content : Text) : async () {
    if (not isAdminOrSubAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins and subAdmins can add content to queue");
    };
    aiContentManager.contentQueue.add(content);
  };

  public shared ({ caller }) func removeFromContentQueue(index : Nat) : async () {
    if (not isAdminOrSubAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins and subAdmins can remove content from queue");
    };
    let newQueue = List.empty<Text>();
    let oldQueue = aiContentManager.contentQueue;
    var currentIndex = 0;

    for (item in oldQueue.values()) {
      if (currentIndex != index) {
        newQueue.add(item);
      };
      currentIndex += 1;
    };

    aiContentManager := {
      aiContentManager with
      contentQueue = newQueue;
    };
  };

  public query ({ caller }) func getContentQueue() : async [Text] {
    if (not isAdminOrSubAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins and subAdmins can view content queue");
    };
    aiContentManager.contentQueue.toArray<Text>();
  };

  public shared ({ caller }) func clearContentQueue() : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can clear content queue");
    };
    aiContentManager := {
      aiContentManager with
      contentQueue = List.empty<Text>();
    };
  };

  // Quiz Score Tracking (User-specific)
  public shared ({ caller }) func saveQuizScore(score : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can save quiz scores");
    };
    let quizScore : QuizScore = {
      id = nextQuizScoreId;
      score;
      timestamp = Time.now();
    };
    nextQuizScoreId += 1;

    let scores = switch (userScores.get(caller)) {
      case (null) { List.empty<QuizScore>() };
      case (?existing) { existing };
    };
    scores.add(quizScore);
    userScores.add(caller, scores);
  };

  public query ({ caller }) func getMyQuizScores() : async [QuizScore] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view quiz scores");
    };
    switch (userScores.get(caller)) {
      case (null) { [] };
      case (?scores) { scores.toArray<QuizScore>() };
    };
  };

  // Admin: View all user scores
  public query ({ caller }) func getAllUserScores() : async [(Principal, [QuizScore])] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all user scores");
    };
    let iter = userScores.entries();
    iter.map<((Principal, List.List<QuizScore>)), (Principal, [QuizScore])>(
      func(entry) { (entry.0, entry.1.toArray<QuizScore>()) }
    ).toArray<(Principal, [QuizScore])>();
  };

  // NDA PYQs Management

  // Upload new PYQ (Admin and SubAdmins)
  public shared ({ caller }) func uploadPYQ(year : Nat, subject : Text, file : Storage.ExternalBlob, fileSize : Nat) : async () {
    if (not isAdminOrSubAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins and subAdmins can upload PYQs");
    };

    let pyq : PYQ = {
      id = nextPYQId;
      year;
      subject;
      file;
      timestamp = Time.now();
      downloads = 0;
      fileSize;
    };
    pyqs.add(nextPYQId, pyq);
    nextPYQId += 1;
  };

  // Download PYQ (Authenticated users only)
  public shared ({ caller }) func downloadPYQ(id : Nat) : async Storage.ExternalBlob {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can download PYQs");
    };

    switch (pyqs.get(id)) {
      case (null) { Runtime.trap("PYQ not found") };
      case (?pyq) {
        let updatedPYQ = {
          pyq with
          downloads = pyq.downloads + 1;
        };
        pyqs.add(id, updatedPYQ);

        pyq.file;
      };
    };
  };

  // Replace existing PYQ file (Admin-only)
  public shared ({ caller }) func replacePYQFile(id : Nat, newFile : Storage.ExternalBlob, newFileSize : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can replace PYQ files");
    };

    switch (pyqs.get(id)) {
      case (null) { Runtime.trap("PYQ not found") };
      case (?pyq) {
        let updatedPYQ = {
          pyq with
          file = newFile;
          fileSize = newFileSize;
          timestamp = Time.now();
        };
        pyqs.add(id, updatedPYQ);
      };
    };
  };

  // Delete PYQ (Admin-only)
  public shared ({ caller }) func deletePYQ(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete PYQs");
    };

    switch (pyqs.get(id)) {
      case (null) { Runtime.trap("PYQ not found") };
      case (?_) { pyqs.remove(id) };
    };
  };

  // Update PYQ metadata (Admin-only)
  public shared ({ caller }) func updatePYQMetadata(id : Nat, year : Nat, subject : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update PYQ metadata");
    };

    switch (pyqs.get(id)) {
      case (null) { Runtime.trap("PYQ not found") };
      case (?pyq) {
        let updatedPYQ = {
          pyq with
          year;
          subject;
        };
        pyqs.add(id, updatedPYQ);
      };
    };
  };

  // List all PYQs (Authenticated users only)
  public query ({ caller }) func getAllPYQs() : async [PYQ] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can access PYQ data");
    };
    pyqs.values().toArray<PYQ>();
  };

  // Get single PYQ details (Authenticated users only)
  public query ({ caller }) func getPYQ(id : Nat) : async ?PYQ {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can access PYQ data");
    };
    pyqs.get(id);
  };

  // Search and filter PYQs (Authenticated users only)
  public query ({ caller }) func searchPYQs(searchTerm : Text) : async [PYQ] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can search PYQs");
    };

    let filtered = pyqs.values().toArray().filter(
      func(pyq) {
        pyq.subject.toLower().contains(#text(searchTerm.toLower()));
      }
    );
    filtered;
  };

  // Filter PYQs by year (Authenticated users only)
  public query ({ caller }) func getPYQsByYear(year : Nat) : async [PYQ] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can filter PYQs");
    };

    let filtered = pyqs.values().toArray().filter(
      func(pyq) { pyq.year == year }
    );
    filtered;
  };

  // Get total number of PYQs (Authenticated users only)
  public query ({ caller }) func getPYQCount() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can access PYQ data");
    };
    pyqs.size();
  };

  // Get download statistics for a PYQ (Admin-only)
  public query ({ caller }) func getPYQDownloadStats(id : Nat) : async ?Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view download statistics");
    };

    switch (pyqs.get(id)) {
      case (null) { null };
      case (?pyq) { ?pyq.downloads };
    };
  };

  // Get all PYQ download statistics (Admin-only)
  public query ({ caller }) func getAllPYQDownloadStats() : async [(Nat, Nat)] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view download statistics");
    };

    let iter = pyqs.entries();
    iter.map<((Nat, PYQ)), (Nat, Nat)>(
      func(entry) { (entry.0, entry.1.downloads) }
    ).toArray<(Nat, Nat)>();
  };

  // Get hero section announcement status
  public query ({ caller }) func checkHeroAnnouncement() : async HeroAnnouncement {
    heroAnnouncement;
  };

  // Update hero section announcements (admin only)
  public shared ({ caller }) func setHeroAnnouncement(announcement : HeroAnnouncement) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update announcements");
    };
    heroAnnouncement := announcement;
  };
};
