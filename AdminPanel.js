import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, ScrollView, Platform, Alert } from 'react-native';
import * as stylesModule from './styles';

const s = stylesModule.s || stylesModule.default;
const h = React.createElement;
const showMsg = (t, m) => (Platform.OS === 'web' ? window.alert(t + ': ' + m) : Alert.alert(t, m));

const getFutureDate = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

const calcFlatTotal = (i) => {
  if (i.flat_status === 'vacant' || i.flat_status === 'inactive') return 0;
  const bills = (Number(i.service_charge) || 0) + (Number(i.gas_bill) || 0) + (Number(i.current_bill) || 0) + (Number(i.moila_bill) || 0) + (Number(i.other_bill) || 0);
  return Number(i.rent || 0) + (bills > 0 ? bills : Number(i.utility || 0)) + Number(i.prev_due || 0);
};

export default function AdminPanel({ visible, onClose, supabase, lang = 'bn' }) {
  const isBn = lang === 'bn';
  const [users, setUsers] = useState([]);
  const [allFlats, setAllFlats] = useState([]);
  const [dates, setDates] = useState({});
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [viewUserFlats, setViewUserFlats] = useState(null);

  useEffect(() => {
    if (visible) loadUsers();
  }, [visible]);

  const loadUsers = async () => {
    setLoading(true);
    const { data: uData, error: uErr } = await supabase.from('profiles').select('*');
    const { data: fData } = await supabase.from('flats').select('*');
    setLoading(false);

    if (uErr) return showMsg('Error', uErr.message);
    if (fData) setAllFlats(fData);
    if (uData) {
      setUsers(uData);
      const initialDates = {};
      uData.forEach((u) => {
        initialDates[u.id] = u.pro_expiry || getFutureDate(30);
      });
      setDates(initialDates);
    }
  };

  const setUserDate = (id, val) => {
    setDates((prev) => ({ ...prev, [id]: val }));
  };

  const sendResetLink = async (userEmail) => {
    if (!userEmail) return showMsg('Error', 'ইমেইল পাওয়া যায়নি');
    const { error } = await supabase.auth.resetPasswordForEmail(userEmail);
    if (error) return showMsg('সমস্যা / Error', error.message);
    showMsg(
      isBn ? 'রিসেট লিংক পাঠানো হয়েছে!' : 'Reset Link Sent!',
      isBn ? `${userEmail} ঠিকানায় পাসওয়ার্ড রিসেট ইমেইল পাঠানো হয়েছে।` : `Password reset email sent to ${userEmail}.`
    );
  };

  const activateWithDate = async (u) => {
    const selectedDate = (dates[u.id] || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(selectedDate)) {
      return showMsg(
        isBn ? 'তারিখ ভুল হয়েছে' : 'Invalid Date',
        isBn ? 'অনুগ্রহ করে YYYY-MM-DD ফরম্যাটে তারিখ লিখুন (যেমন: 2027-01-30)' : 'Please enter date in YYYY-MM-DD format'
      );
    }
    const { error } = await supabase.from('profiles').update({ is_pro: true, status: 'active', pro_expiry: selectedDate }).eq('id', u.id);
    if (error) return showMsg('Update Error', error.message);
    showMsg(isBn ? 'সফল!' : 'Updated!', isBn ? `${u.email} এর Pro চালু হয়েছে (মেয়াদ: ${selectedDate} পর্যন্ত)।` : `Pro activated until ${selectedDate}.`);
    loadUsers();
  };

  const revokePro = async (u) => {
    const { error } = await supabase.from('profiles').update({ is_pro: false, status: 'free', pro_expiry: '' }).eq('id', u.id);
    if (error) return showMsg('Update Error', error.message);
    showMsg(isBn ? 'বন্ধ করা হয়েছে' : 'Revoked', `${u.email} এর Pro প্ল্যান বন্ধ করে Free করা হয়েছে।`);
    loadUsers();
  };

  const getUserStats = (userId) => {
    const uFlats = allFlats.filter((f) => f.user_id === userId);
    const activeFlats = uFlats.filter((f) => f.flat_status !== 'vacant' && f.flat_status !== 'inactive');
    const totalBill = activeFlats.reduce((sum, item) => sum + calcFlatTotal(item), 0);
    const totalPaid = activeFlats.reduce((sum, item) => sum + Number(item.paid || 0), 0);
    const totalDue = totalBill - totalPaid;
    return { count: uFlats.length, uFlats, totalBill, totalPaid, totalDue: totalDue > 0 ? totalDue : 0 };
  };

  const filtered = users.filter((u) => {
    const q = search.toLowerCase();
    return (u.email || '').toLowerCase().includes(q) || (u.owner_name || '').toLowerCase().includes(q) || (u.trx_id || '').toLowerCase().includes(q);
  });
  return h(Modal, { visible, transparent: true, animationType: 'slide' },
    h(View, { style: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', padding: 14 } },
      h(View, { style: [s.card, { maxHeight: '92%', padding: 15 }] },
        viewUserFlats
          ? h(View, { style: { maxHeight: '100%' } },
              h(Text, { style: [s.title, { color: '#0D47A1', marginBottom: 4, fontSize: 16 }] }, `🏠 ${viewUserFlats.owner_name || viewUserFlats.email} - এর ফ্ল্যাট লিস্ট`),
              h(Text, { style: { fontSize: 12, color: '#555', marginBottom: 10 } }, `ইমেইল: ${viewUserFlats.email} | মোট এন্ট্রি: ${viewUserFlats.stats.count} টি`),
              h(ScrollView, { style: { marginBottom: 10, maxHeight: 380 } },
                viewUserFlats.stats.uFlats.length === 0
                  ? h(Text, { style: { textAlign: 'center', color: '#777', padding: 20 } }, 'এই ইউজার এখনো কোনো ফ্ল্যাট যোগ করেননি।')
                  : viewUserFlats.stats.uFlats.map((f) => {
                      const tot = calcFlatTotal(f);
                      const due = tot - Number(f.paid || 0);
                      return h(View, { key: f.id, style: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, padding: 10, marginBottom: 8 } },
                        h(View, { style: { flexDirection: 'row', justifyContent: 'space-between' } },
                          h(Text, { style: { fontWeight: 'bold', fontSize: 14, color: '#0F172A' } }, `${f.flat_no} - ${f.tenant}`),
                          h(Text, { style: { fontWeight: 'bold', fontSize: 12, color: due <= 0 ? '#2E7D32' : '#C62828' } }, f.flat_status === 'vacant' || f.flat_status === 'inactive' ? f.flat_status.toUpperCase() : (due <= 0 ? `Paid: ৳${f.paid || tot}` : `Due: ৳${due}`))
                        ),
                        h(Text, { style: { fontSize: 12, color: '#555', marginTop: 3 } }, `মাস: ${f.billing_month || '-'} | মোবাইল: ${f.phone || '-'} | মোট বিল: ৳${tot} | জমা: ৳${f.paid || 0}`)
                      );
                    })
              ),
              h(TouchableOpacity, { style: [s.btn, { backgroundColor: '#0D47A1' }], onPress: () => setViewUserFlats(null) },
                h(Text, { style: s.btnTxt }, '⬅️ ইউজার লিস্টে ফিরে যান')
              )
            )
          : h(View, null,
              h(View, { style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 } },
                h(Text, { style: [s.title, { color: '#0D47A1', marginBottom: 0, fontSize: 18 }] }, isBn ? `👑 অ্যাডমিন প্যানেল (${users.length} জন)` : `👑 Admin Panel (${users.length} Users)`),
                h(TouchableOpacity, { onPress: loadUsers, style: [s.rBtn, { paddingHorizontal: 10 }] }, h(Text, { style: s.rTxt }, '🔄 Refresh'))
              ),
              h(TextInput, {
                style: s.input,
                placeholder: isBn ? '🔍 নাম, ইমেইল বা TrxID দিয়ে খুঁজুন...' : '🔍 Search by name, email or TrxID...',
                value: search,
                onChangeText: setSearch
              }),
              loading
                ? h(Text, { style: { textAlign: 'center', padding: 20 } }, 'লোড হচ্ছে...')
                : h(ScrollView, { style: { marginBottom: 10, maxHeight: 420 } },
                    filtered.map((u) => {
                      const stats = getUserStats(u.id);
                      return h(View, {
                        key: u.id,
                        style: {
                          backgroundColor: u.status === 'pending' ? '#FFF8E1' : '#F8FAFC',
                          borderWidth: 1,
                          borderColor: u.status === 'pending' ? '#FFB300' : '#E2E8F0',
                          borderRadius: 8,
                          padding: 10,
                          marginBottom: 10
                        }
                      },
                        h(View, { style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } },
                          h(Text, { style: { fontWeight: 'bold', fontSize: 14, color: '#0F172A' } }, u.owner_name || 'No Name'),
                          h(Text, {
                            style: [s.badge, {
                              backgroundColor: u.is_pro ? '#C8E6C9' : u.status === 'pending' ? '#FFE082' : '#E2E8F0',
                              color: u.is_pro ? '#1B5E20' : u.status === 'pending' ? '#E65100' : '#475569'
                            }]
                          }, u.is_pro ? `PRO (${u.pro_expiry || 'Active'})` : (u.status || 'FREE').toUpperCase())
                        ),
                        h(Text, { style: { fontSize: 13, color: '#1565C0', marginTop: 3, fontWeight: '600' } }, `📧 ${u.email}`),
                        u.trx_id && h(Text, { style: { fontSize: 12, color: '#B45309', marginTop: 2, fontWeight: 'bold' } }, `💳 Method: ${u.payment_method || '-'} | TrxID: ${u.trx_id}`),
                        h(View, { style: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#EFF6FF', padding: 8, borderRadius: 6, marginTop: 6, borderWidth: 1, borderColor: '#BFDBFE' } },
                          h(Text, { style: { fontSize: 11, fontWeight: 'bold', color: '#1E3A8A' } }, `🏠 এন্ট্রি: ${stats.count}টি`),
                          h(Text, { style: { fontSize: 11, fontWeight: 'bold', color: '#15803D' } }, `✅ Paid: ৳${stats.totalPaid}`),
                          h(Text, { style: { fontSize: 11, fontWeight: 'bold', color: '#B91C1C' } }, `⚠️ Due: ৳${stats.totalDue}`)
                        ),
                        h(TouchableOpacity, {
                          style: [s.rBtn, { marginTop: 6, backgroundColor: '#E0E7FF', borderWidth: 1, borderColor: '#C7D2FE' }],
                          onPress: () => setViewUserFlats({ ...u, stats })
                        }, h(Text, { style: [s.rTxt, { color: '#3730A3', fontSize: 12 }] }, `👁️ ভাড়াটিয়াদের বিস্তারিত লিস্ট দেখুন (${stats.count})`)),
                        h(View, { style: { marginTop: 8, backgroundColor: '#FFF', padding: 8, borderRadius: 6, borderWidth: 1, borderColor: '#CBD5E1' } },
                          h(Text, { style: { fontSize: 11, fontWeight: 'bold', color: '#475569', marginBottom: 4 } },
                            isBn ? '📅 মেয়াদ শেষের তারিখ (YYYY-MM-DD):' : '📅 Expiry Date (YYYY-MM-DD):'
                          ),
                          h(View, { style: { flexDirection: 'row', gap: 6, alignItems: 'center' } },
                            h(TextInput, {
                              style: [s.input, { flex: 1, marginBottom: 0, paddingVertical: 6, fontSize: 13, backgroundColor: '#F8FAFC' }],
                              placeholder: 'YYYY-MM-DD',
                              value: dates[u.id] || '',
                              onChangeText: (val) => setUserDate(u.id, val)
                            }),
                            h(TouchableOpacity, { style: [s.rBtn, { paddingHorizontal: 8, paddingVertical: 8, backgroundColor: '#E0F2FE' }], onPress: () => setUserDate(u.id, getFutureDate(30)) },
                              h(Text, { style: [s.rTxt, { fontSize: 11, color: '#0369A1' }] }, '+৩০ দিন')
                            ),
                            h(TouchableOpacity, { style: [s.rBtn, { paddingHorizontal: 8, paddingVertical: 8, backgroundColor: '#E0F2FE' }], onPress: () => setUserDate(u.id, getFutureDate(365)) },
                              h(Text, { style: [s.rTxt, { fontSize: 11, color: '#0369A1' }] }, '+১ বছর')
                            )
                          )
                        ),
                        h(View, { style: { flexDirection: 'row', gap: 6, marginTop: 8 } },
                          h(TouchableOpacity, { style: [s.rBtn, { flex: 1, backgroundColor: '#E8F5E9', borderWidth: 1, borderColor: '#A5D6A7' }], onPress: () => activateWithDate(u) },
                            h(Text, { style: [s.rTxt, { color: '#1B5E20' }] }, isBn ? '✅ তারিখসহ Pro দিন' : '✅ Set Pro')
                          ),
                          u.is_pro && h(TouchableOpacity, { style: [s.rBtn, { backgroundColor: '#ECEFF1', paddingHorizontal: 10, borderWidth: 1, borderColor: '#CFD8DC' }], onPress: () => revokePro(u) },
                            h(Text, { style: [s.rTxt, { color: '#37474F' }] }, isBn ? '❌ অফ করুন' : '❌ Off')
                          ),
                          h(TouchableOpacity, { style: [s.rBtn, { backgroundColor: '#FFEBEE', paddingHorizontal: 10, borderWidth: 1, borderColor: '#FFCDD2' }], onPress: () => sendResetLink(u.email) },
                            h(Text, { style: [s.rTxt, { color: '#C62828' }] }, isBn ? '🔑 পাসওয়ার্ড রিসেট' : '🔑 Reset')
                          )
                        )
                      );
                    })
                  ),
              h(TouchableOpacity, { style: [s.btn, { backgroundColor: '#475569' }], onPress: onClose },
                h(Text, { style: s.btnTxt }, isBn ? 'বন্ধ করুন' : 'Close')
              )
            )
      )
    )
  );
}
