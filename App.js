import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, Alert, ScrollView, Platform, Linking } from 'react-native';
import { createClient } from '@supabase/supabase-js';
import PayModal from './PayModal';
import AdminPanel from './AdminPanel';
import * as stylesModule from './styles';

const s = stylesModule.s || stylesModule.default;
const ADMIN_EMAIL = 'sagornilonline@gmail.com';
const OWNER_NAME = 'SaGor', SUPPORT_PHONE = '01611444900', PAYMENT_NUMBER = '01611444900 (bKash Send Money)';
const WA_LINK = ['https://wa.me', '88' + SUPPORT_PHONE].join('/');
const SUPABASE_URL = 'https://' + ['wmyrqlnoevdjigoevmey', 'supabase', 'co'].join('.');
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndteXJxbG5vZXZkamlnb2V2bWV5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5OTk5NzAsImV4cCI6MjExMzU3NTk3MH0.lfAJVEfXII2RcPG_js0__8HxbvJoViuKixY0Mk1M6Kc';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const h = React.createElement;
const showMsg = (t, m) => (Platform.OS === 'web' ? window.alert(t + ': ' + m) : Alert.alert(t, m));

const TR = {
  bn: {
    appName: 'BariWala',
    tagline: 'সব বাড়ির মালিকদের সহজ ও স্মার্ট হিসাব খাতা',
    switchLang: '🌐 EN',
    loginTitle: 'লগইন করুন',
    regTitle: 'নতুন অ্যাকাউন্ট খুলুন',
    ownerPlaceholder: 'বাড়ির মালিকের নাম লিখুন',
    emailPlaceholder: 'ইমেইল দিন',
    passPlaceholder: 'পাসওয়ার্ড দিন (কমপক্ষে ৬ অক্ষর)',
    wait: 'অপেক্ষা করুন...',
    signupBtn: 'সাইন আপ করুন',
    loginBtn: 'প্রবেশ করুন',
    haveAcc: 'আগে থেকেই অ্যাকাউন্ট আছে? লগইন করুন',
    noAcc: 'নতুন ব্যবহারকারী? ফ্রি অ্যাকাউন্ট খুলুন',
    forgotPass: 'পাসওয়ার্ড ভুলে গেছেন? রিসেট করুন',
    unlimitedActive: 'আনলিমিটেড প্ল্যান সক্রিয়',
    expiry: 'মেয়াদ',
    freePlan: 'ফ্রি প্ল্যান (প্রতি বাড়িতে ৩টি ফ্ল্যাট ফ্রি)',
    logout: 'লগআউট',
    profileTitle: '👤 প্রোফাইল ও পাসওয়ার্ড পরিবর্তন',
    emailLbl: 'ইমেইল',
    newOwnerPlaceholder: 'বাড়ির মালিকের নতুন নাম',
    newPassPlaceholder: 'নতুন পাসওয়ার্ড দিন (পরিবর্তন না করলে খালি রাখুন)',
    updateBtn: 'আপডেট করুন',
    closeBtn: 'বন্ধ করুন',
    pendingMsg: 'আপনার ৯৯ টাকা পেমেন্ট যাচাই চলছে... (@sagornil / ' + SUPPORT_PHONE + ')',
    lockedBannerPrefix: '⚠️ ',
    lockedBannerSuffix: 'টি ফ্ল্যাটের তথ্য লক আছে! আনলক করতে Pro নিন (৯৯ টাকা/মাস)',
    upgradeBanner: 'প্রতি বাড়িতে আনলিমিটেড ফ্ল্যাট যোগ করতে Pro নিন (মাত্র ৯৯ টাকা/মাস)',
    allBuildings: '🏢 সব বাড়ি',
    defaultBuilding: 'মূল বাড়ি',
    allYears: '📆 সব সাল',
    allMonths: '📅 সকল মাস',
    totalDueLbl: 'মোট বকেয়া (Due)',
    totalPaidLbl: 'মোট পরিশোধিত (Paid)',
    totalBillLbl: 'মোট বিল',
    totalAdvLbl: 'মোট অ্যাডভান্স',
    unitTi: 'টি',
    closeForm: 'ফর্ম বন্ধ করুন',
    openForm: '+ নতুন ফ্ল্যাট / বাড়ি যোগ করুন',
    editFormTitle: 'ফ্ল্যাটের তথ্য এডিট করুন',
    addFormTitle: 'নতুন ফ্ল্যাটের তথ্য দিন',
    statusLbl: 'ফ্ল্যাটের অবস্থা নির্বাচন করুন:',
    stActive: '✅ ভাড়াটিয়া আছে (Active)',
    stVacant: '🏠 খালি আছে (Vacant)',
    stInactive: '⏸️ সাময়িক বন্ধ (Inactive)',
    pBuilding: 'বাড়ির নাম (যেমন: মূল বাড়ি বা স্বপ্ননীড়)',
    pMonth: 'কোন মাসের ভাড়া (যেমন: January 2027)',
    pFlat: 'ফ্ল্যাট নং (যেমন: 3-A)',
    pTenant: 'ভাড়াটিয়ার নাম',
    pPhone: 'মোবাইল নম্বর',
    pNid: 'NID নম্বর (জাতীয় পরিচয়পত্র)',
    pJoin: 'বাসায় ওঠার তারিখ (DD/MM/YYYY)',
    pAdv: 'অ্যাডভান্স জমা (টাকা)',
    pPrevDue: 'আগের মাসের বকেয়া (অটো আসবে / লিখুন)',
    pRent: 'মাসিক ভাড়া (টাকা)',
    pService: 'সার্ভিস চার্জ (টাকা)',
    pGas: 'গ্যাস বিল (টাকা)',
    pCurrent: 'কারেন্ট বিল (টাকা)',
    pMoila: 'ময়লা বিল (টাকা)',
    pOther: 'অন্যান্য বিল (টাকা)',
    pPaid: 'কত টাকা জমা দিয়েছে?',
    pPaidDate: 'টাকা জমার তারিখ (DD/MM/YYYY)',
    saveBtn: 'সেভ করুন',
    searchPlaceholder: '🔍 ফ্ল্যাট নং, বাড়ি বা ভাড়াটিয়ার নাম দিয়ে খুঁজুন...',
    filterAll: 'সব',
    filterPaid: 'পরিশোধিত',
    filterDue: 'বকেয়া',
    lockedTitle: '🔒 ফ্ল্যাট: ',
    lockedTag: ' - [তথ্য লক করা]',
    proReq: 'PRO প্রয়োজন',
    lockedDesc: 'ফ্রি প্ল্যানে প্রতিটি বাড়িতে সর্বোচ্চ ৩টি ফ্ল্যাটের তথ্য দেখা যায়। এই বাড়ির বাকি ফ্ল্যাট আনলক করতে Pro প্ল্যান নিন।',
    unlockBtn: '🔓 আনলক করতে Pro প্ল্যান নিন (৯৯ টাকা/মাস)',
    statusPaid: 'পরিশোধিত: ৳',
    statusDue: 'বকেয়া: ৳',
    statusVacantBadge: 'খালি (Vacant)',
    statusInactiveBadge: 'সাময়িক বন্ধ (Inactive)',
    monthLbl: 'মাস',
    joinLbl: 'ওঠার তারিখ',
    mobileLbl: 'মোবাইল',
    advLbl: 'অ্যাডভান্স',
    prevDueWarn: '⚠️ আগের মাসের বকেয়া: ৳',
    rentLbl: 'ভাড়া',
    serviceLbl: 'সার্ভিস চার্জ',
    gasLbl: 'গ্যাস',
    currLbl: 'কারেন্ট',
    moilaLbl: 'ময়লা',
    otherLbl: 'অন্যান্য',
    totalLbl: 'মোট',
    paidLbl: 'জমা',
    dateLbl: 'তারিখ',
    detailsBtn: '📋 বিস্তারিত',
    receiptBtn: '🧾 রসিদ',
    copyAllDueBtn: '📢 সব বকেয়া কপি / শেয়ার করুন',
    editBtn: '✏️ এডিট',
    deleteBtn: '🗑️ ডিলিট',
    historyTitle: '📜 ফ্ল্যাট ও ভাড়াটিয়ার বিস্তারিত ইতিহাস',
    tenantLbl: 'ভাড়াটিয়া',
    supportText: 'যেকোনো প্রয়োজনে হোয়াটসঅ্যাপে যোগাযোগ করুন',
    dueStatus: 'বাকি'
  },
  en: {
    appName: 'BariWala',
    tagline: 'Easy & Smart Property & Rent Manager',
    switchLang: '🌐 বাংলা',
    loginTitle: 'Login to Account',
    regTitle: 'Create New Account',
    ownerPlaceholder: 'Enter Owner Name',
    emailPlaceholder: 'Enter Email Address',
    passPlaceholder: 'Enter Password (min 6 chars)',
    wait: 'Please wait...',
    signupBtn: 'Sign Up',
    loginBtn: 'Login',
    haveAcc: 'Already have an account? Login',
    noAcc: 'New user? Create a free account',
    forgotPass: 'Forgot Password? Reset Now',
    unlimitedActive: 'Unlimited Plan Active',
    expiry: 'Expires',
    freePlan: 'Free Plan (3 Flats Free per Building)',
    logout: 'Logout',
    profileTitle: '👤 Profile & Password Settings',
    emailLbl: 'Email',
    newOwnerPlaceholder: 'New Owner Name',
    newPassPlaceholder: 'New Password (leave blank to keep unchanged)',
    updateBtn: 'Update Profile',
    closeBtn: 'Close',
    pendingMsg: 'Your 99 BDT payment is under review... (@sagornil / ' + SUPPORT_PHONE + ')',
    lockedBannerPrefix: '⚠️ ',
    lockedBannerSuffix: ' flat(s) are locked! Upgrade to Pro (99 BDT/mo) to unlock',
    upgradeBanner: 'Upgrade to Pro for Unlimited Flats per Building (Only 99 BDT/mo)',
    allBuildings: '🏢 All Buildings',
    defaultBuilding: 'Main Building',
    allYears: '📆 All Years',
    allMonths: '📅 All Months',
    totalDueLbl: 'Total Due (বকেয়া)',
    totalPaidLbl: 'Total Paid (পরিশোধিত)',
    totalBillLbl: 'Total Bill',
    totalAdvLbl: 'Total Advance',
    unitTi: '',
    closeForm: 'Close Form',
    openForm: '+ Add New Flat / Building',
    editFormTitle: 'Edit Flat Information',
    addFormTitle: 'Add New Flat Information',
    statusLbl: 'Select Flat Status:',
    stActive: '✅ Occupied (Active)',
    stVacant: '🏠 Vacant (Empty)',
    stInactive: '⏸️ Inactive (Off)',
    pBuilding: 'Building / House Name (e.g., Main Building)',
    pMonth: 'Billing Month (e.g., January 2027)',
    pFlat: 'Flat No (e.g., 3-A)',
    pTenant: 'Tenant Name',
    pPhone: 'Mobile Number',
    pNid: 'NID Number',
    pJoin: 'Joining Date (DD/MM/YYYY)',
    pAdv: 'Advance Deposit (BDT)',
    pPrevDue: 'Previous Due (auto-filled / enter)',
    pRent: 'Monthly Rent (BDT)',
    pService: 'Service Charge (BDT)',
    pGas: 'Gas Bill (BDT)',
    pCurrent: 'Electricity Bill (BDT)',
    pMoila: 'Garbage Bill (BDT)',
    pOther: 'Other Bill (BDT)',
    pPaid: 'Amount Paid (BDT)',
    pPaidDate: 'Payment Date (DD/MM/YYYY)',
    saveBtn: 'Save Record',
    searchPlaceholder: '🔍 Search by flat no, building or tenant name...',
    filterAll: 'All',
    filterPaid: 'Paid',
    filterDue: 'Due',
    lockedTitle: '🔒 Flat: ',
    lockedTag: ' - [Locked]',
    proReq: 'PRO Required',
    lockedDesc: 'Free plan supports up to 3 flats per building. Upgrade to Pro to unlock remaining flats.',
    unlockBtn: '🔓 Get Pro Plan to Unlock (99 BDT/mo)',
    statusPaid: 'Paid: ৳',
    statusDue: 'Due: ৳',
    statusVacantBadge: 'Vacant',
    statusInactiveBadge: 'Inactive',
    monthLbl: 'Month',
    joinLbl: 'Joined',
    mobileLbl: 'Mobile',
    advLbl: 'Advance',
    prevDueWarn: '⚠️ Previous Due: ৳',
    rentLbl: 'Rent',
    serviceLbl: 'Service Charge',
    gasLbl: 'Gas',
    currLbl: 'Electricity',
    moilaLbl: 'Garbage',
    otherLbl: 'Other',
    totalLbl: 'Total',
    paidLbl: 'Paid',
    dateLbl: 'Date',
    detailsBtn: '📋 Details',
    receiptBtn: '🧾 Receipt',
    copyAllDueBtn: '📢 Copy / Share All Dues',
    editBtn: '✏️ Edit',
    deleteBtn: '🗑️ Delete',
    historyTitle: '📜 Complete Flat & Tenant History',
    tenantLbl: 'Tenant',
    supportText: 'Contact on WhatsApp for any assistance',
    dueStatus: 'Due'
  }
};
const getToday = () => {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
};
const getCurrentMonth = () => {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const d = new Date();
  return `${months[d.getMonth()]} ${d.getFullYear()}`;
};

export default function App() {
  const [lang, setLang] = useState('bn');
  const t = TR[lang];
  const toggleLang = () => setLang(lang === 'bn' ? 'en' : 'bn');

  const [user, setUser] = useState(null), [ownerName, setOwnerName] = useState(''), [email, setEmail] = useState(''), [password, setPassword] = useState(''), [isRegister, setIsRegister] = useState(false), [loading, setLoading] = useState(false);
  const [flats, setFlats] = useState([]), [isPro, setIsPro] = useState(false), [payStatus, setPayStatus] = useState('free'), [proExpiry, setProExpiry] = useState('');
  const [filter, setFilter] = useState('all'), [selectedBuilding, setSelectedBuilding] = useState('all'), [selectedYear, setSelectedYear] = useState(String(new Date().getFullYear())), [selectedMonth, setSelectedMonth] = useState(getCurrentMonth()), [search, setSearch] = useState('');
  const [showProfileBox, setShowProfileBox] = useState(false), [editOwnerName, setEditOwnerName] = useState(''), [newPassword, setNewPassword] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [flatStatus, setFlatStatus] = useState('active');
  const [buildingName, setBuildingName] = useState('মূল বাড়ি');
  const [flatNo, setFlatNo] = useState(''), [tenant, setTenant] = useState(''), [phone, setPhone] = useState(''), [nid, setNid] = useState('');
  const [joinDate, setJoinDate] = useState(getToday()), [billingMonth, setBillingMonth] = useState(getCurrentMonth());
  const [advance, setAdvance] = useState(''), [prevDue, setPrevDue] = useState(''), [rent, setRent] = useState(''), [serviceCharge, setServiceCharge] = useState(''), [gasBill, setGasBill] = useState(''), [currentBill, setCurrentBill] = useState('');
  const [moilaBill, setMoilaBill] = useState(''), [otherBill, setOtherBill] = useState(''), [paid, setPaid] = useState(''), [paidDate, setPaidDate] = useState(getToday());
  const [showForm, setShowForm] = useState(false), [editId, setEditId] = useState(null), [showPayModal, setShowPayModal] = useState(false), [payMethod, setPayMethod] = useState('bKash'), [trxId, setTrxId] = useState('');
  const [historyFlat, setHistoryFlat] = useState(null);
  const [showAdminModal, setShowAdminModal] = useState(false);

  const isAdmin = user && user.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) setUser(session.user);
    });
  }, []);
  useEffect(() => { if (user) fetchData(); }, [user]);

  useEffect(() => {
    if (!user) return;
    let lastCheckedMonth = getCurrentMonth();
    const timer = setInterval(() => {
      const nowMonth = getCurrentMonth();
      if (nowMonth !== lastCheckedMonth) {
        lastCheckedMonth = nowMonth;
        fetchData();
      }
    }, 30000);
    return () => clearInterval(timer);
  }, [user]);

  const calcTotal = (i) => {
    if (i.flat_status === 'vacant' || i.flat_status === 'inactive') return 0;
    const bills = (Number(i.service_charge) || 0) + (Number(i.gas_bill) || 0) + (Number(i.current_bill) || 0) + (Number(i.moila_bill) || 0) + (Number(i.other_bill) || 0);
    return Number(i.rent || 0) + (bills > 0 ? bills : Number(i.utility || 0)) + Number(i.prev_due || 0);
  };

  const getBName = (item) => {
    const raw = (item.building_name || '').trim();
    if (!raw || raw === 'মূল বাড়ি' || raw === 'Main Building') return t.defaultBuilding;
    return raw;
  };
  const handleFlatNoChange = (val) => {
    setFlatNo(val);
    if (!editId && val.trim()) {
      const cleanVal = val.trim().toLowerCase();
      const curB = (buildingName || 'মূল বাড়ি').trim().toLowerCase();
      const prevRecord = flats.find((f) => (f.flat_no || '').trim().toLowerCase() === cleanVal && getBName(f).toLowerCase() === curB && f.flat_status !== 'vacant' && f.flat_status !== 'inactive');
      if (prevRecord) {
        const lastTotal = calcTotal(prevRecord);
        const lastDue = lastTotal - Number(prevRecord.paid || 0);
        setPrevDue(lastDue > 0 ? String(lastDue) : '0');
        if (!tenant && prevRecord.tenant && prevRecord.tenant !== 'খালি (Vacant)' && prevRecord.tenant !== 'সাময়িক বন্ধ (Inactive)') {
          setTenant(prevRecord.tenant);
          setPhone(prevRecord.phone === 'N/A' ? '' : prevRecord.phone);
          setNid(prevRecord.nid === 'N/A' ? '' : prevRecord.nid);
          setRent(prevRecord.rent ? String(prevRecord.rent) : '');
          setServiceCharge(prevRecord.service_charge ? String(prevRecord.service_charge) : '');
        }
      } else {
        setPrevDue('');
      }
    }
  };

  const fetchData = async () => {
    let activePro = false;
    const fallbackName = user.email ? user.email.split('@')[0] : 'বাড়ির মালিক';
    const { data: p } = await supabase.from('profiles').select('*').eq('id', user.id).single();
    if (p) {
      activePro = p.is_pro === true || isAdmin;
      if (activePro && p.pro_expiry && !isAdmin) {
        const exp = new Date(p.pro_expiry);
        if (!isNaN(exp) && new Date() > exp) {
          activePro = false;
          await supabase.from('profiles').update({ is_pro: false, status: 'expired' }).eq('id', user.id);
        }
      }
      setIsPro(activePro);
      setPayStatus(activePro ? p.status : (p.status === 'pending' ? 'pending' : 'expired'));
      setProExpiry(p.pro_expiry || '');
      if (p.owner_name) setOwnerName(p.owner_name);
      else if (ownerName.trim()) await supabase.from('profiles').update({ owner_name: ownerName.trim() }).eq('id', user.id);
      else setOwnerName(fallbackName);
    } else {
      const finalName = ownerName.trim() || fallbackName;
      setOwnerName(finalName);
      setIsPro(isAdmin);
      await supabase.from('profiles').insert([{ id: user.id, email: user.email, owner_name: finalName, is_pro: isAdmin, status: isAdmin ? 'active' : 'free' }]);
    }

    const { data: f, error: fErr } = await supabase.from('flats').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
    if (fErr) { showMsg('ডেটা লোড সমস্যা', fErr.message); return; }
    if (f) {
      const curMonth = getCurrentMonth();
      const curYear = String(new Date().getFullYear());
      const activeFlats = f.filter((item) => item.flat_status !== 'vacant' && item.flat_status !== 'inactive');

      if (activeFlats.length > 0) {
        const latestByFlat = {};
        activeFlats.forEach((item) => {
          const key = `${getBName(item).toLowerCase()}_${item.flat_no.trim().toLowerCase()}`;
          if (!latestByFlat[key]) latestByFlat[key] = item;
        });

        const autoNewRecords = [];
        Object.values(latestByFlat).forEach((prev) => {
          const alreadyExists = f.some(
            (item) =>
              getBName(item).toLowerCase() === getBName(prev).toLowerCase() &&
              item.flat_no.trim().toLowerCase() === prev.flat_no.trim().toLowerCase() &&
              (item.billing_month || '').trim().toLowerCase() === curMonth.trim().toLowerCase()
          );

          if (!alreadyExists) {
            const prevTot = calcTotal(prev);
            const prevDueAmt = prevTot - Number(prev.paid || 0);
            const sc = Number(prev.service_charge) || 0;
            const g = Number(prev.gas_bill) || 0;
            const m = Number(prev.moila_bill) || 0;
            const o = Number(prev.other_bill) || 0;

            autoNewRecords.push({
              user_id: user.id,
              building_name: getBName(prev),
              flat_status: 'active',
              flat_no: prev.flat_no,
              tenant: prev.tenant,
              phone: prev.phone || 'N/A',
              nid: prev.nid || 'N/A',
              join_date: prev.join_date || getToday(),
              billing_month: curMonth,
              advance: Number(prev.advance) || 0,
              prev_due: prevDueAmt > 0 ? prevDueAmt : 0,
              rent: Number(prev.rent) || 0,
              service_charge: sc,
              gas_bill: g,
              current_bill: 0,
              moila_bill: m,
              other_bill: o,
              utility: sc + g + m + o,
              paid: 0,
              paid_date: 'বাকি'
            });
          }
        });

        if (autoNewRecords.length > 0) {
          const { data: inserted } = await supabase.from('flats').insert(autoNewRecords).select();
          if (inserted && inserted.length > 0) {
            setFlats([...inserted, ...f]);
            setSelectedYear(curYear);
            setSelectedMonth(curMonth);
            setSelectedBuilding('all');
            return;
          }
        }
      }

      setFlats(f);
      setSelectedYear(curYear);
      setSelectedMonth(curMonth);
      setSelectedBuilding('all');
    }
  };
  const handleAuth = async () => {
    if (isRegister && !ownerName.trim()) return showMsg('নাম দিন / Name Required', 'বাড়ির মালিকের নাম লিখুন');
    if (!email.trim() || !password.trim()) return showMsg('তথ্য দিন / Info Required', 'ইমেইল এবং পাসওয়ার্ড দিন');
    setLoading(true);
    try {
      const { data, error } = isRegister ? await supabase.auth.signUp({ email: email.trim(), password: password.trim() }) : await supabase.auth.signInWithPassword({ email: email.trim(), password: password.trim() });
      setLoading(false);
      if (error) return showMsg('সমস্যা / Error', error.message);
      if (data?.user) setUser(data.user);
      else { showMsg('সফল / Success', 'অ্যাকাউন্ট তৈরি হয়েছে! এবার লগইন করুন।'); setIsRegister(false); }
    } catch (err) { setLoading(false); showMsg('নেটওয়ার্ক সমস্যা / Network Error', err.message); }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) return showMsg('ইমেইল দিন', 'আগে উপরের ঘরে আপনার অ্যাকাউন্টের ইমেইলটি লিখুন, তারপর এই বাটনে ক্লিক করুন।');
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
    setLoading(false);
    if (error) return showMsg('সমস্যা', error.message);
    showMsg('ইমেইল পাঠানো হয়েছে!', 'আপনার ইমেইল ইনবক্স (বা Spam ফোল্ডার) চেক করুন।');
  };

  const openProfileSettings = () => { setEditOwnerName(ownerName); setNewPassword(''); setShowProfileBox(!showProfileBox); };

  const updateProfileAndPassword = async () => {
    if (!editOwnerName.trim()) return showMsg('নাম দিন', 'বাড়ির মালিকের নাম খালি রাখা যাবে না');
    const { error: nameErr } = await supabase.from('profiles').update({ owner_name: editOwnerName.trim() }).eq('id', user.id);
    if (nameErr) return showMsg('সমস্যা', nameErr.message);
    setOwnerName(editOwnerName.trim());

    if (newPassword.trim()) {
      if (newPassword.trim().length < 6) return showMsg('পাসওয়ার্ড ছোট', 'নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের দিন');
      const { error: passErr } = await supabase.auth.updateUser({ password: newPassword.trim() });
      if (passErr) return showMsg('পাসওয়ার্ড পরিবর্তন হয়নি', passErr.message);
      showMsg('সফল!', 'প্রোফাইল নাম এবং নতুন পাসওয়ার্ড উভয়ই আপডেট হয়েছে!');
    } else {
      showMsg('সফল!', 'প্রোফাইল নাম আপডেট হয়েছে!');
    }
    setNewPassword(''); setShowProfileBox(false);
  };

  const resetForm = () => {
    setEditId(null); setFlatStatus('active'); setBuildingName(selectedBuilding === 'all' ? t.defaultBuilding : selectedBuilding); setFlatNo(''); setTenant(''); setPhone(''); setNid(''); setJoinDate(getToday()); setBillingMonth(getCurrentMonth());
    setAdvance(''); setPrevDue(''); setRent(''); setServiceCharge(''); setGasBill(''); setCurrentBill(''); setMoilaBill(''); setOtherBill(''); setPaid(''); setPaidDate(getToday()); setShowForm(false);
  };

  const handleOpenAddForm = () => {
    if (showForm) return resetForm();
    const curB = selectedBuilding === 'all' ? t.defaultBuilding : selectedBuilding;
    const bFlats = flats.filter((f) => getBName(f) === curB);
    const uniqueFlatsInBuilding = new Set(bFlats.map((f) => f.flat_no)).size;
    if (!isPro && uniqueFlatsInBuilding >= 3) return setShowPayModal(true);
    setEditId(null); setFlatStatus('active'); setBuildingName(curB); setJoinDate(getToday()); setBillingMonth(selectedMonth === 'all' ? getCurrentMonth() : selectedMonth); setPaidDate(getToday()); setShowForm(true);
  };

  const startEdit = (item) => {
    setHistoryFlat(null);
    setEditId(item.id); setFlatStatus(item.flat_status || 'active'); setBuildingName(getBName(item)); setFlatNo(item.flat_no);
    setTenant(item.tenant === 'খালি (Vacant)' || item.tenant === 'সাময়িক বন্ধ (Inactive)' ? '' : item.tenant);
    setPhone(item.phone === 'N/A' ? '' : item.phone); setNid(item.nid === 'N/A' ? '' : (item.nid || ''));
    setJoinDate(item.join_date || getToday()); setBillingMonth(item.billing_month || getCurrentMonth());
    setAdvance(item.advance ? String(item.advance) : ''); setPrevDue(item.prev_due ? String(item.prev_due) : ''); setRent(item.rent ? String(item.rent) : '');
    setServiceCharge(item.service_charge ? String(item.service_charge) : '');
    setGasBill(item.gas_bill ? String(item.gas_bill) : ''); setCurrentBill(item.current_bill ? String(item.current_bill) : '');
    setMoilaBill(item.moila_bill ? String(item.moila_bill) : ''); setOtherBill(item.other_bill ? String(item.other_bill) : '');
    setPaid(item.paid ? String(item.paid) : ''); setPaidDate(item.paid_date || getToday()); setShowForm(true);
  };

  const saveFlat = async () => {
    if (!flatNo.trim()) return showMsg('তথ্য অসম্পূর্ণ', 'ফ্ল্যাট নং দিন');
    if (flatStatus === 'active' && (!tenant.trim() || !rent)) {
      return showMsg('তথ্য অসম্পূর্ণ', 'ভাড়াটিয়ার নাম এবং মাসিক ভাড়া দিন (অথবা ফ্ল্যাট খালি/বন্ধ নির্বাচন করুন)');
    }
    const finalBName = (buildingName || t.defaultBuilding).trim();
    if (!editId && !isPro) {
      const bFlats = flats.filter((f) => getBName(f) === finalBName);
      const existingFlats = new Set(bFlats.map((f) => f.flat_no.trim().toLowerCase()));
      if (!existingFlats.has(flatNo.trim().toLowerCase()) && existingFlats.size >= 3) {
        return setShowPayModal(true);
      }
    }

    const isOff = flatStatus === 'vacant' || flatStatus === 'inactive';
    const sc = isOff ? 0 : (Number(serviceCharge) || 0), g = isOff ? 0 : (Number(gasBill) || 0), c = isOff ? 0 : (Number(currentBill) || 0), m = isOff ? 0 : (Number(moilaBill) || 0), o = isOff ? 0 : (Number(otherBill) || 0), paidAmt = isOff ? 0 : (Number(paid) || 0);
    const defaultTenantLabel = flatStatus === 'vacant' ? 'খালি (Vacant)' : flatStatus === 'inactive' ? 'সাময়িক বন্ধ (Inactive)' : tenant;

    const itemData = {
      user_id: user.id, building_name: finalBName, flat_status: flatStatus, flat_no: flatNo.trim(),
      tenant: isOff ? defaultTenantLabel : tenant.trim(), phone: isOff ? 'N/A' : (phone || 'N/A'), nid: isOff ? 'N/A' : (nid || 'N/A'),
      join_date: joinDate.trim() || getToday(), billing_month: billingMonth.trim() || getCurrentMonth(),
      advance: isOff ? 0 : (Number(advance) || 0), prev_due: isOff ? 0 : (Number(prevDue) || 0), rent: isOff ? 0 : (Number(rent) || 0),
      service_charge: sc, gas_bill: g, current_bill: c, moila_bill: m, other_bill: o, utility: sc + g + c + m + o,
      paid: paidAmt, paid_date: isOff ? '-' : (paidAmt > 0 ? (paidDate.trim() || getToday()) : 'বাকি')
    };

    if (editId) {
      const { data, error } = await supabase.from('flats').update(itemData).eq('id', editId).select();
      if (error) return showMsg('আপডেট হয়নি', error.message);
      if (data && data.length > 0) setFlats(flats.map((f) => (f.id === editId ? data[0] : f)));
      showMsg('সফল / Success', 'তথ্য আপডেট হয়েছে!');
    } else {
      const { data, error } = await supabase.from('flats').insert([itemData]).select();
      if (error) return showMsg('সেভ হয়নি', error.message);
      if (data && data.length > 0) setFlats([data[0], ...flats]);
    }
    resetForm();
  };

  const deleteFlat = async (id) => {
    const confirmTxt = lang === 'bn' ? 'আপনি কি নিশ্চিত যে এই তথ্যটি ডিলিট করতে চান?' : 'Are you sure you want to delete this record?';
    if (Platform.OS === 'web' && !window.confirm(confirmTxt)) return;
    const { error } = await supabase.from('flats').delete().eq('id', id);
    if (error) return showMsg('ডিলিট হয়নি', error.message);
    const updatedList = flats.filter((item) => item.id !== id);
    setFlats(updatedList);
    if (historyFlat && updatedList.filter((f) => f.flat_no === historyFlat.flat_no && getBName(f) === getBName(historyFlat)).length === 0) setHistoryFlat(null);
  };

  const submitPayment = async () => {
    if (!trxId.trim()) return showMsg('TrxID দিন', 'টাকা পাঠানোর পর TrxID লিখুন');
    const { error } = await supabase.from('profiles').update({ trx_id: trxId, payment_method: payMethod, status: 'pending' }).eq('id', user.id);
    if (error) return showMsg('সমস্যা', error.message);
    setPayStatus('pending'); setShowPayModal(false); showMsg('ধন্যবাদ!', `পেমেন্ট তথ্য জমা হয়েছে। যাচাই করে শীঘ্রই Pro চালু করা হবে।`);
  };

  const shareReceipt = async (item) => {
    const total = calcTotal(item), due = total - Number(item.paid || 0), isBn = lang === 'bn';
    if (Platform.OS === 'web') {
      const canvas = document.createElement('canvas');
      canvas.width = 600; canvas.height = 800;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, 600, 800);
      ctx.fillStyle = '#0D47A1'; ctx.fillRect(0, 0, 600, 115);

      ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 26px sans-serif';
      ctx.fillText(isBn ? `🏠 BariWala - ${getBName(item)}` : `🏠 BariWala - ${getBName(item)}`, 30, 52);
      ctx.font = '18px sans-serif';
      ctx.fillText(isBn ? `মাস: ${item.billing_month || getCurrentMonth()} | মালিক: ${ownerName}` : `Month: ${item.billing_month || getCurrentMonth()} | Owner: ${ownerName}`, 30, 88);

      ctx.fillStyle = '#222222'; ctx.font = 'bold 20px sans-serif';
      ctx.fillText(isBn ? `ফ্ল্যাট নং: ${item.flat_no}   |   ভাড়াটিয়া: ${item.tenant}` : `Flat No: ${item.flat_no}   |   Tenant: ${item.tenant}`, 30, 155);
      ctx.font = '17px sans-serif'; ctx.fillStyle = '#555555';
      ctx.fillText(isBn ? `মোবাইল: ${item.phone}  |  NID: ${item.nid || 'N/A'}` : `Mobile: ${item.phone}  |  NID: ${item.nid || 'N/A'}`, 30, 188);
      ctx.fillText(isBn ? `বাসায় ওঠার তারিখ: ${item.join_date || '-'}  |  অ্যাডভান্স: ৳${item.advance || 0}` : `Joining Date: ${item.join_date || '-'}  |  Advance: ৳${item.advance || 0}`, 30, 218);

      ctx.strokeStyle = '#DDDDDD'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(30, 240); ctx.lineTo(570, 240); ctx.stroke();

      const rows = isBn
        ? [['আগের মাসের বকেয়া', `৳${item.prev_due || 0}`], ['মাসিক ভাড়া', `৳${item.rent || 0}`], ['সার্ভিস চার্জ', `৳${item.service_charge || 0}`], ['গ্যাস বিল', `৳${item.gas_bill || 0}`], ['কারেন্ট বিল', `৳${item.current_bill || 0}`], ['ময়লা বিল', `৳${item.moila_bill || 0}`], ['অন্যান্য বিল', `৳${item.other_bill || 0}`]]
        : [['Previous Due', `৳${item.prev_due || 0}`], ['Monthly Rent', `৳${item.rent || 0}`], ['Service Charge', `৳${item.service_charge || 0}`], ['Gas Bill', `৳${item.gas_bill || 0}`], ['Electricity Bill', `৳${item.current_bill || 0}`], ['Garbage Bill', `৳${item.moila_bill || 0}`], ['Other Bill', `৳${item.other_bill || 0}`]];

      let y = 278; ctx.font = '19px sans-serif';
      rows.forEach(([label, val]) => { ctx.fillStyle = '#333333'; ctx.fillText(label, 35, y); ctx.fillText(val, 460, y); y += 38; });

      ctx.beginPath(); ctx.moveTo(30, y - 12); ctx.lineTo(570, y - 12); ctx.stroke();
      ctx.font = 'bold 22px sans-serif'; ctx.fillStyle = '#0D47A1';
      ctx.fillText(isBn ? 'সর্বমোট বিল:' : 'Total Bill:', 35, y + 25); ctx.fillText(`৳${total}`, 460, y + 25);

      ctx.fillStyle = '#2E7D32';
      ctx.fillText(isBn ? `জমা (${item.paid_date || '-'}):` : `Paid (${item.paid_date || '-'}):`, 35, y + 66); ctx.fillText(`৳${item.paid || 0}`, 460, y + 66);

      ctx.fillStyle = due > 0 ? '#C62828' : '#1B5E20';
      ctx.fillText(due > 0 ? (isBn ? 'বর্তমান বকেয়া:' : 'Current Due:') : (isBn ? 'অবস্থা:' : 'Status:'), 35, y + 108);
      ctx.fillText(due > 0 ? `৳${due}` : (isBn ? `পরিশোধিত (৳${item.paid || total})` : `Paid (৳${item.paid || total})`), 430, y + 108);

      ctx.fillStyle = '#F5F5F5'; ctx.fillRect(0, 740, 600, 60);
      ctx.fillStyle = '#777777'; ctx.font = '15px sans-serif';
      ctx.fillText(`Generated by BariWala  •  Developed by ${OWNER_NAME}`, 30, 776);

      const link = document.createElement('a');
      link.download = `Receipt_${getBName(item)}_${item.flat_no}_${isBn ? 'BN' : 'EN'}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.95);
      document.body.appendChild(link); link.click(); document.body.removeChild(link);
      showMsg(isBn ? 'ডাউনলোড সফল!' : 'Download Complete!', isBn ? 'রসিদ JPG ছবিটি ডাউনলোড ফোল্ডারে সেভ হয়েছে।' : 'Receipt JPG saved.');
    }
  };

  const renderStylishLogo = (isHeader = false) => h(View, { style: { flexDirection: 'row', alignItems: 'center', justifyContent: isHeader ? 'flex-start' : 'center' } },
    h(Text, { style: { fontSize: isHeader ? 22 : 34, marginRight: 6 } }, '🏠'),
    h(Text, { style: { fontSize: isHeader ? 22 : 34, fontWeight: '900', color: isHeader ? '#FFFFFF' : '#0F172A', letterSpacing: 0.8 } }, 'Bari'),
    h(Text, { style: { fontSize: isHeader ? 22 : 34, fontWeight: '900', color: isHeader ? '#FFD54F' : '#2563EB', letterSpacing: 0.8 } }, 'Wala'),
    h(View, { style: { backgroundColor: isHeader ? 'rgba(255,255,255,0.2)' : '#EFF6FF', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 6, marginLeft: 7 } },
      h(Text, { style: { fontSize: isHeader ? 11 : 13, fontWeight: 'bold', color: isHeader ? '#FFF' : '#1D4ED8' } }, 'বাড়িওয়ালা')
    ),
    isHeader && isPro && h(View, { style: { backgroundColor: '#FFC107', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginLeft: 6 } },
      h(Text, { style: { fontSize: 10, fontWeight: '900', color: '#000' } }, 'PRO')
    )
  );

  const selectedFlatHistory = historyFlat ? flats.filter((f) => f.flat_no === historyFlat.flat_no && getBName(f) === getBName(historyFlat)) : [];
  const historyTotalBill = selectedFlatHistory.reduce((sum, i) => sum + calcTotal(i), 0);
  const historyTotalPaid = selectedFlatHistory.reduce((sum, i) => sum + Number(i.paid || 0), 0);
  const historyTotalDue = historyTotalBill - historyTotalPaid;

  const getYearFromMonth = (mStr) => {
    const match = (mStr || '').match(/\d{4}/);
    return match ? match[0] : String(new Date().getFullYear());
  };

  const curYrNum = new Date().getFullYear();
  const baseYears = [String(curYrNum + 1), String(curYrNum), String(curYrNum - 1)];
  const allBuildings = ['all', ...Array.from(new Set(flats.map((f) => getBName(f))))];
  const allYears = ['all', ...Array.from(new Set([...baseYears, ...flats.map((f) => getYearFromMonth(f.billing_month))])).sort().reverse()];

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const activeYrForMonths = selectedYear === 'all' ? String(curYrNum) : selectedYear;
  const generatedYearMonths = monthNames.map((m) => `${m} ${activeYrForMonths}`);
  const allMonths = ['all', ...Array.from(new Set([...generatedYearMonths, ...flats.map((f) => f.billing_month || getCurrentMonth())])).filter((m) => selectedYear === 'all' || getYearFromMonth(m) === selectedYear)];

  const allowedIds = new Set();
  if (!isPro) {
    const byBuilding = {};
    [...flats].reverse().forEach((item) => {
      const b = getBName(item);
      if (!byBuilding[b]) byBuilding[b] = new Set();
      const fKey = item.flat_no.trim().toLowerCase();
      if (byBuilding[b].size < 3 || byBuilding[b].has(fKey)) {
        byBuilding[b].add(fKey);
        allowedIds.add(item.id);
      }
    });
  }
  const isItemLocked = (item) => !isPro && !allowedIds.has(item.id);

  const scopeFlats = flats.filter((f) => {
    const mStr = f.billing_month || getCurrentMonth();
    if (selectedBuilding !== 'all' && getBName(f) !== selectedBuilding) return false;
    if (selectedYear !== 'all' && getYearFromMonth(mStr) !== selectedYear) return false;
    if (selectedMonth !== 'all' && mStr !== selectedMonth) return false;
    return true;
  });

  const unlockedFilteredFlats = scopeFlats.filter((item) => !isItemLocked(item));
  const lockedCount = scopeFlats.filter((item) => isItemLocked(item)).length;

  const activeUnlockedFlats = unlockedFilteredFlats.filter((i) => i.flat_status !== 'vacant' && i.flat_status !== 'inactive');
  const totalRent = activeUnlockedFlats.reduce((sum, i) => sum + calcTotal(i), 0);
  const totalCollected = activeUnlockedFlats.reduce((sum, i) => sum + Number(i.paid || 0), 0);
  const totalDue = totalRent - totalCollected;
  const totalAdvance = activeUnlockedFlats.reduce((sum, i) => sum + Number(i.advance || 0), 0);
  const paidCount = activeUnlockedFlats.filter((i) => calcTotal(i) - Number(i.paid || 0) <= 0).length;
  const dueCount = activeUnlockedFlats.length - paidCount;

  const filteredFlats = scopeFlats.filter((item) => {
    const isOff = item.flat_status === 'vacant' || item.flat_status === 'inactive';
    const due = calcTotal(item) - Number(item.paid || 0);
    if (filter === 'paid' && (isOff || due > 0)) return false;
    if (filter === 'due' && (isOff || due <= 0)) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (item.flat_no || '').toLowerCase().includes(q) || (item.tenant || '').toLowerCase().includes(q) || getBName(item).toLowerCase().includes(q) || (item.phone || '').includes(q);
    }
    return true;
  });

  const renderSupportFooter = () => h(View, { style: s.creditBox },
    h(Text, { style: s.creditSub }, 'Developed by'),
    h(Text, { style: s.creditName }, OWNER_NAME),
    h(View, { style: { marginTop: 10, backgroundColor: '#F1F8E9', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#C5E1A5', alignItems: 'center' } },
      h(Text, { style: { fontSize: 13, color: '#2E7D32', fontWeight: 'bold', marginBottom: 6 } }, t.supportText),
      h(TouchableOpacity, { onPress: () => Linking.openURL(WA_LINK), style: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#25D366', paddingVertical: 7, paddingHorizontal: 16, borderRadius: 20, marginBottom: 6 } },
        h(View, { style: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', marginRight: 7 } }, h(Text, { style: { fontSize: 13 } }, '💬')),
        h(Text, { style: { color: '#FFF', fontWeight: 'bold', fontSize: 14 } }, 'WhatsApp: @sagornil')
      ),
      h(Text, { style: { fontSize: 16, fontWeight: 'bold', color: '#1B5E20' } }, SUPPORT_PHONE)
    )
  );
  if (!user) {
    return h(SafeAreaView, { style: s.authBox },
      h(View, { style: { alignItems: 'flex-end', marginBottom: 15 } },
        h(TouchableOpacity, { onPress: toggleLang, style: s.langBtnAuth }, h(Text, { style: s.langBtnAuthTxt }, t.switchLang))
      ),
      renderStylishLogo(false),
      h(Text, { style: [s.sub, { marginTop: 6 }] }, t.tagline),
      h(View, { style: s.card },
        h(Text, { style: s.title }, isRegister ? t.regTitle : t.loginTitle),
        isRegister && h(TextInput, { style: s.input, placeholder: t.ownerPlaceholder, value: ownerName, onChangeText: setOwnerName }),
        h(TextInput, { style: s.input, placeholder: t.emailPlaceholder, value: email, onChangeText: setEmail, autoCapitalize: 'none' }),
        h(TextInput, { style: s.input, placeholder: t.passPlaceholder, value: password, onChangeText: setPassword, secureTextEntry: true }),
        h(TouchableOpacity, { style: s.btn, onPress: handleAuth, disabled: loading }, h(Text, { style: s.btnTxt }, loading ? t.wait : isRegister ? t.signupBtn : t.loginBtn)),
        h(TouchableOpacity, { onPress: () => setIsRegister(!isRegister) }, h(Text, { style: s.link }, isRegister ? t.haveAcc : t.noAcc)),
        !isRegister && h(TouchableOpacity, { onPress: handleForgotPassword, style: { marginTop: 8 } },
          h(Text, { style: { textAlign: 'center', color: '#C62828', fontSize: 13, fontWeight: 'bold' } }, t.forgotPass)
        )
      ),
      renderSupportFooter()
    );
  }

  return h(SafeAreaView, { style: s.container },
    h(View, { style: s.header },
      h(View, null,
        renderStylishLogo(true),
        h(Text, { style: [s.hSub, { marginTop: 3 }] }, isPro ? (proExpiry ? `${t.expiry}: ${proExpiry}` : t.unlimitedActive) : t.freePlan)
      ),
      h(View, { style: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' } },
        isAdmin && h(TouchableOpacity, { onPress: () => setShowAdminModal(true), style: [s.outBtn, { backgroundColor: '#FF6F00' }] }, h(Text, { style: [s.outTxt, { color: '#FFF' }] }, '👑 Admin')),
        h(TouchableOpacity, { onPress: toggleLang, style: [s.outBtn, { backgroundColor: '#FFD54F' }] }, h(Text, { style: [s.outTxt, { color: '#0F172A' }] }, t.switchLang)),
        h(TouchableOpacity, { onPress: openProfileSettings, style: [s.outBtn, { backgroundColor: '#E3F2FD' }] }, h(Text, { style: [s.outTxt, { color: '#0D47A1' }] }, `👤 ${ownerName} ⚙️`)),
        h(TouchableOpacity, { onPress: async () => { await supabase.auth.signOut(); setUser(null); setOwnerName(''); setShowProfileBox(false); }, style: s.outBtn }, h(Text, { style: s.outTxt }, t.logout))
      )
    ),
    h(ScrollView, { contentContainerStyle: s.pad },
      showProfileBox && h(View, { style: [s.card, { borderWidth: 1, borderColor: '#1565C0', marginBottom: 10 }] },
        h(Text, { style: s.title }, t.profileTitle),
        h(Text, { style: { fontSize: 12, color: '#555', marginBottom: 6 } }, `${t.emailLbl}: ${user.email}`),
        h(TextInput, { style: s.input, placeholder: t.newOwnerPlaceholder, value: editOwnerName, onChangeText: setEditOwnerName }),
        h(TextInput, { style: s.input, placeholder: t.newPassPlaceholder, value: newPassword, onChangeText: setNewPassword, secureTextEntry: true }),
        h(View, { style: { flexDirection: 'row', gap: 8 } },
          h(TouchableOpacity, { style: [s.btn, { flex: 1 }], onPress: updateProfileAndPassword }, h(Text, { style: s.btnTxt }, t.updateBtn)),
          h(TouchableOpacity, { style: [s.btn, { flex: 1, backgroundColor: '#757575' }], onPress: () => setShowProfileBox(false) }, h(Text, { style: s.btnTxt }, t.closeBtn))
        )
      ),
      !isPro && h(TouchableOpacity, { style: s.proBanner, onPress: () => setShowPayModal(true) },
        h(Text, { style: s.proBannerTxt }, payStatus === 'pending' ? t.pendingMsg : (lockedCount > 0 ? t.lockedBannerPrefix + lockedCount + t.lockedBannerSuffix : t.upgradeBanner))
      ),
      h(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false, style: { marginBottom: 6 } },
        allBuildings.map((b) => h(TouchableOpacity, {
          key: b,
          style: [s.rBtn, { marginRight: 6, paddingHorizontal: 12, backgroundColor: selectedBuilding === b ? '#1E3A8A' : '#EFF6FF', borderWidth: 1, borderColor: '#BFDBFE' }],
          onPress: () => setSelectedBuilding(b)
        }, h(Text, { style: [s.rTxt, { color: selectedBuilding === b ? '#FFF' : '#1E3A8A' }] }, b === 'all' ? t.allBuildings : '🏠 ' + b)))
      ),
      h(TouchableOpacity, {
        style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#E3F2FD', padding: 11, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#90CAF9' },
        onPress: () => setShowDatePicker(true)
      },
        h(Text, { style: { fontWeight: 'bold', color: '#0D47A1', fontSize: 13 } },
          `📅 ${selectedMonth !== 'all' ? selectedMonth : (selectedYear !== 'all' ? `${t.allMonths} (${selectedYear})` : `${t.allYears} • ${t.allMonths}`)}`
        ),
        h(Text, { style: { fontWeight: 'bold', color: '#1565C0', fontSize: 12 } }, lang === 'bn' ? 'পরিবর্তন করুন 🔽' : 'Change 🔽')
      ),
      h(View, { style: s.row },
        h(View, { style: [s.statBig, { backgroundColor: '#FFEBEE', borderColor: '#FFCDD2', borderWidth: 1 }] },
          h(Text, { style: [s.sLbl, { color: '#B71C1C', fontWeight: 'bold' }] }, t.totalDueLbl),
          h(Text, { style: [s.sValBig, { color: '#C62828' }] }, '৳' + (totalDue > 0 ? totalDue : 0))
        ),
        h(View, { style: [s.statBig, { backgroundColor: '#E8F5E9', borderColor: '#C8E6C9', borderWidth: 1 }] },
          h(Text, { style: [s.sLbl, { color: '#1B5E20', fontWeight: 'bold' }] }, t.totalPaidLbl),
          h(Text, { style: [s.sValBig, { color: '#2E7D32' }] }, '৳' + totalCollected)
        )
      ),
      h(View, { style: [s.row, { marginTop: 8 }] },
        h(View, { style: [s.stat, { backgroundColor: '#E3F2FD' }] }, h(Text, { style: s.sLbl }, t.totalBillLbl), h(Text, { style: s.sVal }, '৳' + totalRent)),
        h(View, { style: [s.stat, { backgroundColor: '#F3E5F5' }] }, h(Text, { style: s.sLbl }, t.totalAdvLbl), h(Text, { style: [s.sVal, { color: '#6A1B9A' }] }, '৳' + totalAdvance)),
        h(View, { style: [s.stat, { backgroundColor: '#FFF3E0' }] }, h(Text, { style: s.sLbl }, `${t.filterPaid}/${t.filterDue}`), h(Text, { style: [s.sVal, { color: '#E65100' }] }, `${paidCount}${t.unitTi} / ${dueCount}${t.unitTi}`))
      ),
      h(TouchableOpacity, { style: s.addBtn, onPress: handleOpenAddForm }, h(Text, { style: s.btnTxt }, showForm ? t.closeForm : t.openForm)),
      showForm && h(View, { style: s.card },
        h(Text, { style: s.title }, editId ? t.editFormTitle : t.addFormTitle),
        h(Text, { style: { fontSize: 12, fontWeight: 'bold', color: '#444', marginBottom: 6 } }, t.statusLbl),
        h(View, { style: { flexDirection: 'row', gap: 6, marginBottom: 10 } },
          [{ key: 'active', label: t.stActive, activeBg: '#2E7D32' }, { key: 'vacant', label: t.stVacant, activeBg: '#EF6C00' }, { key: 'inactive', label: t.stInactive, activeBg: '#546E7A' }].map((st) =>
            h(TouchableOpacity, { key: st.key, style: [s.rBtn, { flex: 1, paddingVertical: 8, backgroundColor: flatStatus === st.key ? st.activeBg : '#EEEEEE' }], onPress: () => setFlatStatus(st.key) },
              h(Text, { style: [s.rTxt, { fontSize: 11, color: flatStatus === st.key ? '#FFF' : '#333' }] }, st.label)
            )
          )
        ),
        allBuildings.length > 2 && h(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false, style: { marginBottom: 6 } },
          allBuildings.filter((b) => b !== 'all').map((b) => h(TouchableOpacity, {
            key: b,
            style: [s.rBtn, { marginRight: 6, paddingHorizontal: 10, backgroundColor: buildingName === b ? '#1E3A8A' : '#E2E8F0' }],
            onPress: () => setBuildingName(b)
          }, h(Text, { style: [s.rTxt, { fontSize: 11, color: buildingName === b ? '#FFF' : '#333' }] }, '🏠 ' + b)))
        ),
        h(TextInput, { style: s.input, placeholder: t.pBuilding, value: buildingName, onChangeText: setBuildingName }),
        h(TextInput, { style: s.input, placeholder: t.pMonth, value: billingMonth, onChangeText: setBillingMonth }),
        h(TextInput, { style: s.input, placeholder: t.pFlat, value: flatNo, onChangeText: handleFlatNoChange }),
        flatStatus === 'active' && h(View, null,
          h(TextInput, { style: s.input, placeholder: t.pTenant, value: tenant, onChangeText: setTenant }),
          h(TextInput, { style: s.input, placeholder: t.pPhone, keyboardType: 'phone-pad', value: phone, onChangeText: setPhone }),
          h(TextInput, { style: s.input, placeholder: t.pNid, keyboardType: 'numeric', value: nid, onChangeText: setNid }),
          h(TextInput, { style: s.input, placeholder: t.pJoin, value: joinDate, onChangeText: setJoinDate }),
          h(TextInput, { style: s.input, placeholder: t.pAdv, keyboardType: 'numeric', value: advance, onChangeText: setAdvance }),
          h(TextInput, { style: s.input, placeholder: t.pPrevDue, keyboardType: 'numeric', value: prevDue, onChangeText: setPrevDue }),
          h(TextInput, { style: s.input, placeholder: t.pRent, keyboardType: 'numeric', value: rent, onChangeText: setRent }),
          h(TextInput, { style: s.input, placeholder: t.pService, keyboardType: 'numeric', value: serviceCharge, onChangeText: setServiceCharge }),
          h(TextInput, { style: s.input, placeholder: t.pGas, keyboardType: 'numeric', value: gasBill, onChangeText: setGasBill }),
          h(TextInput, { style: s.input, placeholder: t.pCurrent, keyboardType: 'numeric', value: currentBill, onChangeText: setCurrentBill }),
          h(TextInput, { style: s.input, placeholder: t.pMoila, keyboardType: 'numeric', value: moilaBill, onChangeText: setMoilaBill }),
          h(TextInput, { style: s.input, placeholder: t.pOther, keyboardType: 'numeric', value: otherBill, onChangeText: setOtherBill }),
          h(TextInput, { style: s.input, placeholder: t.pPaid, keyboardType: 'numeric', value: paid, onChangeText: setPaid }),
          h(TextInput, { style: s.input, placeholder: t.pPaidDate, value: paidDate, onChangeText: setPaidDate })
        ),
        h(TouchableOpacity, { style: s.btn, onPress: saveFlat }, h(Text, { style: s.btnTxt }, editId ? t.updateBtn : t.saveBtn))
      ),
      h(TextInput, { style: [s.input, { marginTop: 10, backgroundColor: '#FFF' }], placeholder: t.searchPlaceholder, value: search, onChangeText: setSearch }),
      h(View, { style: { flexDirection: 'row', gap: 6, marginBottom: 10 } },
        h(TouchableOpacity, { style: [s.rBtn, { flex: 1, backgroundColor: filter === 'all' ? '#1565C0' : '#E0E0E0' }], onPress: () => setFilter('all') }, h(Text, { style: [s.rTxt, { color: filter === 'all' ? '#FFF' : '#333' }] }, `${t.filterAll} (${unlockedFilteredFlats.length})`)),
        h(TouchableOpacity, { style: [s.rBtn, { flex: 1, backgroundColor: filter === 'paid' ? '#2E7D32' : '#E8F5E9' }], onPress: () => setFilter('paid') }, h(Text, { style: [s.rTxt, { color: filter === 'paid' ? '#FFF' : '#2E7D32' }] }, `${t.filterPaid} (${paidCount})`)),
        h(TouchableOpacity, { style: [s.rBtn, { flex: 1, backgroundColor: filter === 'due' ? '#C62828' : '#FFEBEE' }], onPress: () => setFilter('due') }, h(Text, { style: [s.rTxt, { color: filter === 'due' ? '#FFF' : '#C62828' }] }, `${t.filterDue} (${dueCount})`))
      ),
      filteredFlats.map((item) => {
        const locked = isItemLocked(item);
        if (locked) {
          return h(View, { key: item.id, style: [s.fCard, { backgroundColor: '#F5F5F5', borderColor: '#BDBDBD', borderWidth: 1 }] },
            h(View, { style: s.fTop },
              h(Text, { style: [s.fTitle, { color: '#616161' }] }, `${t.lockedTitle}${item.flat_no} (${getBName(item)})${t.lockedTag}`),
              h(Text, { style: [s.badge, { backgroundColor: '#FFE082', color: '#E65100' }] }, t.proReq)
            ),
            h(Text, { style: [s.fDet, { color: '#757575', marginTop: 4 }] }, t.lockedDesc),
            h(TouchableOpacity, { style: [s.btn, { marginTop: 10, backgroundColor: '#E65100', paddingVertical: 8 }], onPress: () => setShowPayModal(true) }, h(Text, { style: s.btnTxt }, t.unlockBtn))
          );
        }
        const isVacant = item.flat_status === 'vacant', isInactive = item.flat_status === 'inactive';
        if (isVacant || isInactive) {
          return h(View, { key: item.id, style: [s.fCard, { backgroundColor: isVacant ? '#FFF8E1' : '#ECEFF1', borderColor: isVacant ? '#FFE082' : '#CFD8DC', borderWidth: 1 }] },
            h(View, { style: s.fTop },
              h(Text, { style: s.fTitle }, `${item.flat_no} - ${isVacant ? t.statusVacantBadge : t.statusInactiveBadge}`),
              h(Text, { style: [s.badge, { backgroundColor: isVacant ? '#FFECB3' : '#CFD8DC', color: isVacant ? '#E65100' : '#37474F' }] }, isVacant ? '🏠 VACANT' : '⏸️ INACTIVE')
            ),
            h(Text, { style: [s.fDet, { color: '#555', marginTop: 2 }] }, `🏠 ${getBName(item)} | 📅 ${t.monthLbl}: ${item.billing_month || getCurrentMonth()}`),
            h(View, { style: { flexDirection: 'row', gap: 8, marginTop: 10 } },
              h(TouchableOpacity, { style: [s.rBtn, { flex: 1, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#BDBDBD' }], onPress: () => startEdit(item) }, h(Text, { style: [s.rTxt, { color: '#333' }] }, t.editBtn)),
              h(TouchableOpacity, { style: [s.rBtn, { flex: 1, backgroundColor: '#FFEBEE', borderWidth: 1, borderColor: '#FFCDD2' }], onPress: () => deleteFlat(item.id) }, h(Text, { style: [s.rTxt, { color: '#C62828' }] }, t.deleteBtn))
            )
          );
        }
        const total = calcTotal(item), due = total - Number(item.paid || 0);
        return h(View, { key: item.id, style: s.fCard },
          h(View, { style: s.fTop },
            h(Text, { style: s.fTitle }, `${item.flat_no} - ${item.tenant}`),
            h(Text, { style: [s.badge, { backgroundColor: due <= 0 ? '#C8E6C9' : '#FFCDD2', color: due <= 0 ? '#1B5E20' : '#B71C1C' }] }, due <= 0 ? t.statusPaid + (item.paid || total) : t.statusDue + due)
          ),
          h(Text, { style: [s.fDet, { color: '#475569', fontWeight: '600', marginTop: 2 }] }, `🏠 ${getBName(item)} | 📞 ${item.phone} | 📅 ${item.billing_month || ''}`),
          h(View, { style: { flexDirection: 'row', gap: 6, marginTop: 10 } },
            h(TouchableOpacity, { style: [s.rBtn, { flex: 1, backgroundColor: '#0D47A1', paddingVertical: 9 }], onPress: () => setHistoryFlat(item) }, h(Text, { style: [s.rTxt, { color: '#FFFFFF', fontSize: 12 }] }, t.detailsBtn)),
            h(TouchableOpacity, { style: [s.rBtn, { flex: 1, backgroundColor: '#E8F5E9', paddingVertical: 9, borderWidth: 1, borderColor: '#A5D6A7' }], onPress: () => shareReceipt(item) }, h(Text, { style: [s.rTxt, { color: '#1B5E20', fontSize: 12 }] }, t.receiptBtn))
          )
        );
      }),
      renderSupportFooter()
    ),
    showDatePicker && h(View, { style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'center', padding: 16, zIndex: 999 } },
      h(View, { style: [s.card, { padding: 16 }] },
        h(Text, { style: [s.title, { color: '#0D47A1', fontSize: 16, marginBottom: 10 }] }, lang === 'bn' ? '📅 সাল ও মাস নির্বাচন করুন' : '📅 Select Year & Month'),
        h(Text, { style: { fontSize: 12, fontWeight: 'bold', color: '#475569', marginBottom: 6 } }, lang === 'bn' ? '১. সাল নির্বাচন করুন:' : '1. Select Year:'),
        h(View, { style: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12 } },
          allYears.map((yr) => h(TouchableOpacity, {
            key: yr,
            style: [s.rBtn, { paddingHorizontal: 12, paddingVertical: 8, backgroundColor: selectedYear === yr ? '#00695C' : '#E0F2F1' }],
            onPress: () => { setSelectedYear(yr); setSelectedMonth('all'); }
          }, h(Text, { style: [s.rTxt, { color: selectedYear === yr ? '#FFF' : '#00695C', fontSize: 12 }] }, yr === 'all' ? t.allYears : yr)))
        ),
                h(Text, { style: { fontSize: 12, fontWeight: 'bold', color: '#475569', marginBottom: 6 } }, lang === 'bn' ? '২. মাস নির্বাচন করুন:' : '2. Select Month:'),
        h(View, { style: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 } },
          allMonths.map((m) => h(TouchableOpacity, {
            key: m,

            style: [s.rBtn, { paddingHorizontal: 10, paddingVertical: 8, backgroundColor: selectedMonth === m ? '#0D47A1' : '#EFF6FF' }],
            onPress: () => { setSelectedMonth(m); setShowDatePicker(false); }
          }, h(Text, { style: [s.rTxt, { color: selectedMonth === m ? '#FFF' : '#1E3A8A', fontSize: 12 }] }, m === 'all' ? t.allMonths : m.split(' ')[0])))
        ),
        h(TouchableOpacity, { style: [s.btn, { backgroundColor: '#475569' }], onPress: () => setShowDatePicker(false) },
          h(Text, { style: s.btnTxt }, t.closeBtn)
        )
      )
    ),
    historyFlat && h(View, { style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'center', padding: 14, zIndex: 999 } },
      h(View, { style: [s.card, { maxHeight: '88%', padding: 15 }] },
        h(Text, { style: [s.title, { color: '#0D47A1', marginBottom: 4, fontSize: 17 }] }, `${t.historyTitle} (${getBName(historyFlat)} - ${historyFlat.flat_no})`),
        h(Text, { style: { fontSize: 13, color: '#333', fontWeight: 'bold', marginBottom: 2 } }, `${t.tenantLbl}: ${historyFlat.tenant} | ${t.mobileLbl}: ${historyFlat.phone}`),
        h(Text, { style: { fontSize: 12, color: '#555', marginBottom: 10 } }, `NID: ${historyFlat.nid || 'N/A'} | ${t.joinLbl}: ${historyFlat.join_date || '-'} | ${t.advLbl}: ৳${historyFlat.advance || 0}`),
        h(View, { style: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#F1F5F9', padding: 10, borderRadius: 8, marginBottom: 10 } },
          h(Text, { style: { fontSize: 12, fontWeight: 'bold', color: '#0F172A' } }, `${t.totalLbl}: ৳${historyTotalBill}`),
          h(Text, { style: { fontSize: 12, fontWeight: 'bold', color: '#2E7D32' } }, `${t.paidLbl}: ৳${historyTotalPaid}`),
          h(Text, { style: { fontSize: 12, fontWeight: 'bold', color: '#C62828' } }, `${t.filterDue}: ৳${historyTotalDue > 0 ? historyTotalDue : 0}`)
        ),
        h(ScrollView, { style: { marginBottom: 10 } },
          selectedFlatHistory.map((hItem) => {
            const mTotal = calcTotal(hItem), mDue = mTotal - Number(hItem.paid || 0);
            return h(View, { key: hItem.id, style: { backgroundColor: '#FAFAFA', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, padding: 10, marginBottom: 8 } },
              h(View, { style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } },
                h(Text, { style: { fontWeight: 'bold', color: '#1565C0', fontSize: 14 } }, '📅 ' + (hItem.billing_month || 'N/A')),
                h(Text, { style: { fontWeight: 'bold', fontSize: 13, color: mDue <= 0 ? '#2E7D32' : '#C62828' } }, mDue <= 0 ? t.statusPaid + (hItem.paid || mTotal) : t.statusDue + mDue)
              ),
              Number(hItem.prev_due) > 0 && h(Text, { style: { fontSize: 12, color: '#C62828', fontWeight: 'bold', marginTop: 3 } }, t.prevDueWarn + hItem.prev_due),
              h(Text, { style: { fontSize: 12, color: '#555', marginTop: 4 } }, `${t.rentLbl}: ৳${hItem.rent || 0} | ${t.serviceLbl}: ৳${hItem.service_charge || 0} | ${t.gasLbl}: ৳${hItem.gas_bill || 0}`),
              h(Text, { style: { fontSize: 12, color: '#555', marginTop: 2 } }, `${t.currLbl}: ৳${hItem.current_bill || 0} | ${t.moilaLbl}: ৳${hItem.moila_bill || 0} | ${t.otherLbl}: ৳${hItem.other_bill || 0}`),
              h(Text, { style: { fontSize: 13, color: '#222', fontWeight: '600', marginTop: 4 } }, `${t.totalLbl}: ৳${mTotal} | ${t.paidLbl}: ৳${hItem.paid || 0} (${t.dateLbl}: ${hItem.paid_date || t.dueStatus})`),
              h(View, { style: { flexDirection: 'row', gap: 8, marginTop: 8 } },
                h(TouchableOpacity, { style: [s.rBtn, { flex: 1, backgroundColor: '#FFF3E0', borderWidth: 1, borderColor: '#FFE0B2' }], onPress: () => startEdit(hItem) }, h(Text, { style: [s.rTxt, { color: '#E65100' }] }, t.editBtn)),
                h(TouchableOpacity, { style: [s.rBtn, { flex: 1, backgroundColor: '#FFEBEE', borderWidth: 1, borderColor: '#FFCDD2' }], onPress: () => deleteFlat(hItem.id) }, h(Text, { style: [s.rTxt, { color: '#C62828' }] }, t.deleteBtn))
              )
            );
          })
        ),
        h(TouchableOpacity, { style: [s.btn, { backgroundColor: '#475569' }], onPress: () => setHistoryFlat(null) }, h(Text, { style: s.btnTxt }, t.closeBtn))
      )
    ),
    h(PayModal, { visible: showPayModal, onClose: () => setShowPayModal(false), payNumber: PAYMENT_NUMBER, payMethod: payMethod, setPayMethod: setPayMethod, trxId: trxId, setTrxId: setTrxId, onSubmit: submitPayment, lang: lang }),
    isAdmin && h(AdminPanel, { visible: showAdminModal, onClose: () => setShowAdminModal(false), supabase: supabase, lang: lang })
  );
}
