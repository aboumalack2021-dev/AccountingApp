const KEY='mahaseby_v3';
const OLD='mahaseby_v2';
const today=()=>new Date().toISOString().slice(0,10);
let db=JSON.parse(localStorage.getItem(KEY)||'null');
if(!db){const old=JSON.parse(localStorage.getItem(OLD)||'null');db=old?{...old,banks:[],categories:['الدكان','مصروفات شخصية','حساب الزوجة','حساب الأبناء','حساب العائلة','صدقات'],debtors:[],creditors:[],transactions:(old.transactions||[]).map(t=>({...t,kind:t.type==='debit'?'income':'expense',fromType:t.type==='debit'?'other':'cash',toType:t.type==='debit'?'cash':'category',fromName:'',toName:t.account||'عام'}))}:{accounts:[],transactions:[],currencies:[{code:'USD',name:'الدولار الأمريكي'},{code:'SAR',name:'الريال السعودي'}],mainCurrency:'USD',fontSize:'medium',banks:[],categories:['الدكان','مصروفات شخصية','حساب الزوجة','حساب الأبناء','حساب العائلة','صدقات'],debtors:[],creditors:[]};}
db.banks=db.banks||[];db.categories=db.categories||[];db.debtors=db.debtors||[];db.creditors=db.creditors||[];db.currencies=db.currencies||[{code:'USD',name:'الدولار الأمريكي'},{code:'SAR',name:'الريال السعودي'}];db.mainCurrency=db.mainCurrency||'USD';db.fontSize=db.fontSize||'medium';
function save(){localStorage.setItem(KEY,JSON.stringify(db))}
function esc(s){return String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
function money(n){return Number(n||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
let toastTimer;
function toast(message,type='success'){
 const x=document.getElementById('toast');
 if(!x)return;
 clearTimeout(toastTimer);
 x.textContent=message;
 x.className='show '+(type==='error'?'error':'success');
 toastTimer=setTimeout(()=>x.classList.remove('show'),2600);
}
function validAmount(id){
 const el=document.getElementById(id);
 if(!el)return {ok:false,message:'تعذر العثور على خانة المبلغ'};
 const raw=el.value.trim();
 if(!raw)return {ok:false,message:'أدخل المبلغ أولًا'};
 if(!/^\d+(\.\d+)?$/.test(raw))return {ok:false,message:'المبلغ يجب أن يحتوي على أرقام فقط، مع نقطة عشرية واحدة عند الحاجة'};
 const value=Number(raw);
 if(!Number.isFinite(value)||value<=0)return {ok:false,message:'المبلغ يجب أن يكون أكبر من صفر'};
 return {ok:true,value};
}
function sanitizeAmountInput(el){
 let v=el.value.replace(/[^0-9.]/g,'');
 const first=v.indexOf('.');
 if(first!==-1)v=v.slice(0,first+1)+v.slice(first+1).replace(/\./g,'');
 el.value=v;
}
function bindAmountInputs(){
 document.querySelectorAll('input.amount-input').forEach(el=>{
   el.addEventListener('input',()=>sanitizeAmountInput(el));
   el.addEventListener('beforeinput',e=>{if(e.data && /[^0-9.]/.test(e.data))e.preventDefault()});
 });
}
function setFont(){document.body.classList.remove('font-small','font-large');if(db.fontSize==='small')document.body.classList.add('font-small');if(db.fontSize==='large')document.body.classList.add('font-large')};setFont();
const screen=document.getElementById('screen');
function nav(name){location.hash=name;render(name)}
document.querySelectorAll('[data-screen]').forEach(b=>b.onclick=()=>nav(b.dataset.screen));
window.addEventListener('hashchange',()=>render(location.hash.slice(1)||'home'));
function header(title,back='home'){return `<div class="page-title"><button class="back" onclick="nav('${back}')">‹</button><h2>${title}</h2></div>`}
function sumMain(filter){return db.transactions.filter(t=>t.currency===db.mainCurrency).reduce((s,t)=>s+(filter(t)||0),0)}
function dashboard(){
 const income=sumMain(t=>t.kind==='income'?+t.amount:0),expense=sumMain(t=>t.kind==='expense'?+t.amount:0);
 const liquid=sumMain(t=>{if(t.kind==='income'&&['cash','bank','other'].includes(t.toType))return +t.amount;if(t.kind==='expense'&&['cash','bank','other'].includes(t.fromType))return -+t.amount;if(t.kind==='transfer')return 0;return 0});
 const cur=db.mainCurrency;
 return `<section class="hero"><span class="section-kicker">لوحة التحكم</span><h1>مرحبًا بك 👋</h1><p>تابع أموالك وعملياتك اليومية من مكان واحد.</p></section>
 <section class="balance"><div class="balance-title">الرصيد المتاح</div><small>بالعملة الرئيسية · ${cur}</small><div class="amount">${money(liquid)} <span class="gold" style="font-size:.35em">${cur}</span></div><div class="balance-row"><div><span>إجمالي الإيرادات</span><b class="green">${money(income)}</b></div><div></div><div><span>إجمالي المصروفات</span><b class="red">${money(expense)}</b></div></div></section>
 <div class="quick-grid"><button class="quick income" onclick="nav('income')"><span class="qicon">↗</span><strong>إضافة إيراد</strong></button><button class="quick expense" onclick="nav('expense')"><span class="qicon">↙</span><strong>إضافة مصروف</strong></button><button class="quick transfer" onclick="nav('transfer')"><span class="qicon">⇄</span><strong>تحويل داخلي</strong></button></div>
 <div class="section-heading"><h3>آخر العمليات</h3><button class="mini" onclick="nav('transactions')">عرض الكل</button></div><div class="card">${recent(5)}</div>`;
}
function recent(n){const arr=[...db.transactions].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,n);if(!arr.length)return '<div class="empty">لا توجد عمليات مسجلة بعد.</div>';return arr.map(txRow).join('')}
function txRow(t){let label=t.kind==='income'?'إيراد':t.kind==='expense'?'مصروف':'تحويل داخلي';let cls=t.kind==='income'?'in':t.kind==='expense'?'out':'transfer';let sign=t.kind==='income'?'+':t.kind==='expense'?'−':'⇄';return `<div class="tx-line"><div><b>${esc(label)}</b> <span class="tag ${cls}">${esc(t.currency)}</span><div class="subtle">${esc(t.date)} · ${esc(t.description||t.toName||t.fromName||'بدون بيان')}</div><div class="subtle">${esc(t.fromName||'')} ${t.kind==='transfer'?' ←→ ':t.kind==='income'?' ← ': ' → '}${esc(t.toName||'')}</div>${t.paid?' <span class="tag in">✓ سداد نقدي</span>':''}</div><div class="tx-amount ${t.kind==='income'?'green':t.kind==='expense'?'red':''}">${sign}${money(t.amount)}<br><small>${esc(t.currency)}</small></div></div>`}
function transactions(){return `${header('العمليات')}<div class="quick-grid"><button class="quick income" onclick="nav('income')"><span class="qicon">↗</span><strong>إيراد</strong></button><button class="quick expense" onclick="nav('expense')"><span class="qicon">↙</span><strong>مصروف</strong></button><button class="quick transfer" onclick="nav('transfer')"><span class="qicon">⇄</span><strong>تحويل</strong></button></div><div class="card"><input class="input search" placeholder="🔎 ابحث في العمليات" oninput="filterTx(this.value)"><div id="txList">${txList()}</div></div>`}
function txList(q=''){q=q.trim().toLowerCase();let arr=[...db.transactions].sort((a,b)=>b.date.localeCompare(a.date));arr=arr.filter(t=>(JSON.stringify(t)).toLowerCase().includes(q));if(!arr.length)return '<div class="empty">لا توجد عمليات.</div>';return arr.map(t=>`${txRow(t)}<div style="display:flex;gap:7px;justify-content:flex-start;margin:-7px 0 8px"><button class="mini" onclick="editTx('${t.id}')">تعديل</button><button class="mini" style="background:#fff0f1;color:#c23f49" onclick="deleteTx('${t.id}')">حذف</button></div>`).join('')}
function filterTx(q){document.getElementById('txList').innerHTML=txList(q)}
function accounts(){return `${header('الحسابات')}<div class="notice">هنا تظهر حسابات الأشخاص والجهات التي تتعامل معها. لن يتكرر الاسم نفسه.</div><div class="inline"><input id="newAcc" class="input" placeholder="اسم حساب جديد"><button class="mini" onclick="addAccountQuick()">＋ إضافة</button></div><div class="card"><input class="input search" placeholder="🔎 بحث" oninput="filterAccounts(this.value)"><div id="accList">${accList()}</div></div>`}
function addAccountQuick(){const x=document.getElementById('newAcc').value.trim();if(!x)return toast('اكتب اسم الحساب');if(db.accounts.some(a=>a.name.trim().toLowerCase()===x.toLowerCase()))return toast('فشل الحفظ: هذا الحساب موجود بالفعل','error');db.accounts.push({id:Date.now().toString(),name:x,phone:'',email:''});save();render('accounts');toast('تمت إضافة الحساب بنجاح','success')}
function accList(q=''){q=q.toLowerCase();let a=db.accounts.filter(x=>x.name.toLowerCase().includes(q));if(!a.length)return '<div class="empty">لا توجد حسابات.</div>';return a.map(x=>`<div class="account-option"><div><b>${esc(x.name)}</b><small>${x.phone||'حساب شخصي'}</small></div><span>›</span></div>`).join('')}
function filterAccounts(q){document.getElementById('accList').innerHTML=accList(q)}
function field(label,id,type='text',placeholder='',value=''){const amountClass=type==='number'?' amount-input':'';const inputMode=type==='number'?' inputmode="decimal"':'';return `<div class="field"><label>${label}</label><input id="${id}" class="input${amountClass}" type="${type}"${inputMode} autocomplete="off" placeholder="${placeholder}" value="${esc(value)}"></div>`}
function currencySelect(id='currency',value=db.mainCurrency){return `<select id="${id}" class="select">${db.currencies.map(c=>`<option value="${esc(c.code)}" ${c.code===value?'selected':''}>${esc(c.name)} — ${esc(c.code)}</option>`).join('')}</select>`}
function bankSelect(id,value=''){return `<select id="${id}" class="select"><option value="">اختر البنك</option>${db.banks.map(b=>`<option ${b===value?'selected':''}>${esc(b)}</option>`).join('')}</select>`}
function bankPicker(id,label){return `<div class="field"><label>${label}</label><div class="inline">${bankSelect(id)}<button class="mini" onclick="bankModal()">＋ بنك</button></div></div>`}
function income(){return `${header('إضافة إيراد')}<div class="card"><div class="actions">${field('المبلغ','inAmount','number','0.00') }<div class="field"><label>العملة</label>${currencySelect('inCurrency')}</div></div><div class="field"><label>من حساب</label><select id="inFrom" class="select" onchange="incomeFromChanged()"><option value="salary">راتب</option><option value="bonus">مكافآت</option><option value="debt">سداد دين لنا</option><option value="advance">سلفة</option><option value="other">أخرى</option></select></div><div id="debtorBox"></div><div id="incomeOtherBox"></div><div class="field"><label>إلى الحساب</label><select id="inTo" class="select" onchange="incomeToChanged()"><option value="cash">كاش</option><option value="bank">بنك</option><option value="other">أخرى</option></select></div><div id="incomeBankBox"></div><div class="field"><label>تاريخ العملية</label><input id="inDate" class="input" type="date" value="${today()}"></div>${field('البيان','inDesc','text','وصف اختياري')}<button class="wide primary" onclick="saveIncome()">حفظ الإيراد</button></div>`}
function incomeFromChanged(){const v=document.getElementById('inFrom').value;let h='';if(v==='debt'){h=`<div class="field"><label>الطرف الذي عليه الدين لنا</label><div class="inline"><select id="debtor" class="select"><option value="">اختر الحساب</option>${db.accounts.map(a=>`<option value="${a.id}">${esc(a.name)}</option>`).join('')}</select><button class="mini" onclick="nav('new-account')">＋ حساب</button></div></div>`}else if(v==='other')h=field('مصدر الإيراد','inOther','text','مثال: بيع، عمل إضافي');document.getElementById('debtorBox').innerHTML=h;document.getElementById('incomeOtherBox').innerHTML=''}
function incomeToChanged(){document.getElementById('incomeBankBox').innerHTML=document.getElementById('inTo').value==='bank'?bankPicker('inBank','إلى البنك'):''}
function saveIncome(){
 const check=validAmount('inAmount'); if(!check.ok)return toast(check.message,'error');
 const amount=check.value;
 const from=document.getElementById('inFrom').value,to=document.getElementById('inTo').value;
 if(to==='bank'&&!db.banks.length)return toast('لا يمكن الحفظ: أضف بنكًا أولًا','error');
 if(from==='debt'&&!document.getElementById('debtor')?.value)return toast('لا يمكن الحفظ: اختر الطرف الذي سدد الدين','error');
 if(to==='bank'&&!document.getElementById('inBank')?.value)return toast('لا يمكن الحفظ: اختر البنك','error');
 let fromName={salary:'راتب',bonus:'مكافآت',advance:'سلفة',other:document.getElementById('inOther')?.value||'أخرى',debt:document.getElementById('debtor')?.selectedOptions[0]?.text||'سداد دين لنا'}[from];
 if(from==='other'&&!document.getElementById('inOther')?.value.trim())return toast('لا يمكن الحفظ: اكتب مصدر الإيراد','error');
 let toName=to==='cash'?'كاش':to==='bank'?document.getElementById('inBank').value:'أخرى';
 db.transactions.push({id:Date.now().toString(),kind:'income',amount,currency:document.getElementById('inCurrency').value,fromType:from,fromName,toType:to,toName,date:document.getElementById('inDate').value,description:document.getElementById('inDesc').value.trim(),debtorId:document.getElementById('debtor')?.value||null,paid:false});
 save(); toast('تم حفظ الإيراد بنجاح','success'); nav('transactions');
}
function expense(){return `${header('إضافة مصروف')}<div class="card"><div class="actions">${field('المبلغ','exAmount','number','0.00')}<div class="field"><label>العملة</label>${currencySelect('exCurrency')}</div></div><div class="field"><label>من حساب</label><select id="exFrom" class="select" onchange="expenseFromChanged()"><option value="cash">كاش</option><option value="bank">بنك</option><option value="debt">ديون علي</option><option value="other">أخرى</option></select></div><div id="expenseBankBox"></div><div id="expenseOtherBox"></div><div class="field"><label>إلى حساب / تصنيف المصروف</label><div class="inline"><select id="exCat" class="select">${db.categories.map(c=>`<option>${esc(c)}</option>`).join('')}<option value="__other">أخرى</option></select><button class="mini" onclick="categoryModal()">＋ تصنيف</button></div></div><div class="field"><label>تاريخ العملية</label><input id="exDate" class="input" type="date" value="${today()}"></div>${field('البيان','exDesc','text','وصف اختياري')}<button class="wide primary" onclick="saveExpense()">حفظ المصروف</button></div>`}
function expenseFromChanged(){const v=document.getElementById('exFrom').value;document.getElementById('expenseBankBox').innerHTML=v==='bank'?bankPicker('exBank','من البنك'):'';document.getElementById('expenseOtherBox').innerHTML=v==='other'?field('مصدر آخر','exOther','text','مثال: سلفة، شخص'):''}
function saveExpense(){
 const check=validAmount('exAmount'); if(!check.ok)return toast(check.message,'error');
 const amount=check.value;
 const from=document.getElementById('exFrom').value;
 if(from==='bank'&&!db.banks.length)return toast('لا يمكن الحفظ: أضف بنكًا أولًا','error');
 if(from==='bank'&&!document.getElementById('exBank')?.value)return toast('لا يمكن الحفظ: اختر البنك','error');
 if(from==='other'&&!document.getElementById('exOther')?.value.trim())return toast('لا يمكن الحفظ: اكتب مصدر الحساب','error');
 const cat=document.getElementById('exCat').value;
 if(!cat||cat==='__other')return toast('لا يمكن الحفظ: اختر تصنيفًا أو أضف تصنيفًا','error');
 let fromName=from==='cash'?'كاش':from==='bank'?document.getElementById('exBank').value:from==='debt'?'ديون علي':document.getElementById('exOther')?.value||'أخرى';
 db.transactions.push({id:Date.now().toString(),kind:'expense',amount,currency:document.getElementById('exCurrency').value,fromType:from,fromName,toType:'category',toName:cat,date:document.getElementById('exDate').value,description:document.getElementById('exDesc').value.trim(),paid:false});
 save(); toast('تم حفظ المصروف بنجاح','success'); nav('transactions');
}
function transfer(){return `${header('تحويل داخلي')}<div class="card"><div class="actions">${field('المبلغ','trAmount','number','0.00')}<div class="field"><label>العملة</label>${currencySelect('trCurrency')}</div></div><div class="field"><label>التاريخ</label><input id="trDate" class="input" type="date" value="${today()}"></div><div class="field"><label>من حساب</label><select id="trFrom" class="select" onchange="transferChanged()"><option value="cash">كاش</option><option value="bank">بنك</option></select></div><div id="trFromBank"></div><div class="field"><label>البيان</label><input id="trDesc" class="input" placeholder="وصف اختياري"></div><div class="field"><label>إلى حساب</label><select id="trTo" class="select" onchange="transferChanged()"><option value="cash">كاش</option><option value="bank">بنك</option></select></div><div id="trToBank"></div><button class="wide primary" onclick="saveTransfer()">حفظ التحويل</button></div>`}
function transferChanged(){const f=document.getElementById('trFrom').value,t=document.getElementById('trTo').value;document.getElementById('trFromBank').innerHTML=f==='bank'?bankPicker('trFromBankSel','من البنك'):'';document.getElementById('trToBank').innerHTML=t==='bank'?bankPicker('trToBankSel','إلى البنك'):''}
function saveTransfer(){
 const check=validAmount('trAmount'); if(!check.ok)return toast(check.message,'error');
 const amount=check.value;
 const f=document.getElementById('trFrom').value,t=document.getElementById('trTo').value;
 if(f===t&&f==='cash')return toast('لا يمكن الحفظ: لا يمكن التحويل من كاش إلى كاش','error');
 if(f==='bank'&&!document.getElementById('trFromBankSel')?.value)return toast('لا يمكن الحفظ: اختر بنك المصدر','error');
 if(t==='bank'&&!document.getElementById('trToBankSel')?.value)return toast('لا يمكن الحفظ: اختر بنك الوجهة','error');
 let fn=f==='cash'?'كاش':document.getElementById('trFromBankSel').value,tn=t==='cash'?'كاش':document.getElementById('trToBankSel').value;
 if(fn===tn)return toast('لا يمكن الحفظ: البنك المصدر والوجهة متطابقان','error');
 db.transactions.push({id:Date.now().toString(),kind:'transfer',amount,currency:document.getElementById('trCurrency').value,fromType:f,fromName:fn,toType:t,toName:tn,date:document.getElementById('trDate').value,description:document.getElementById('trDesc').value.trim()});
 save(); toast('تم حفظ التحويل بنجاح','success'); nav('transactions');
}
function newAccount(){return `${header('حساب جديد','home')}<div class="card">${field('اسم الحساب','newName','text','اكتب الاسم')}${field('رقم الهاتف (اختياري)','newPhone','tel','رقم الهاتف')}${field('البريد (اختياري)','newEmail','email','البريد الإلكتروني')}<button class="wide primary" onclick="saveAccount()">حفظ الحساب</button></div>`}
function saveAccount(){const n=document.getElementById('newName').value.trim();if(!n)return toast('فشل الحفظ: اكتب اسم الحساب','error');if(db.accounts.some(a=>a.name.trim().toLowerCase()===n.toLowerCase()))return toast('فشل الحفظ: هذا الحساب موجود بالفعل','error');db.accounts.push({id:Date.now().toString(),name:n,phone:document.getElementById('newPhone').value.trim(),email:document.getElementById('newEmail').value.trim()});save();toast('تم حفظ الحساب بنجاح','success');nav('accounts')}
function settings(){return `${header('الإعدادات')}<div class="setting-title">المظهر</div><div class="card"><div class="setting-row"><span>حجم الخط</span><div class="font-buttons"><button class="${db.fontSize==='small'?'chosen':''}" onclick="changeFont('small')">صغير</button><button class="${db.fontSize==='medium'?'chosen':''}" onclick="changeFont('medium')">متوسط</button><button class="${db.fontSize==='large'?'chosen':''}" onclick="changeFont('large')">كبير</button></div></div></div><div class="setting-title">العملات</div><div class="card"><div class="setting-row"><span>العملة الرئيسية<br><small class="subtle">${esc(db.mainCurrency)}</small></span><button class="mini" onclick="currencyModal(false)">تثبيت</button></div><button class="wide dark" onclick="currencyModal(true)">＋ إضافة عملة</button><div class="subtle" style="margin-top:10px">لا يتم جمع عملات مختلفة في رصيد واحد دون سعر صرف؛ التحويل بين العملات سيضاف في مرحلة لاحقة.</div></div><div class="setting-title">البنوك والتصنيفات</div><div class="card"><div class="setting-row"><span>البنوك</span><button class="mini" onclick="bankModal()">＋ إضافة بنك</button></div>${db.banks.length?db.banks.map(b=>`<div class="bank-row"><span>${esc(b)}</span><span class="pill">بنك</span></div>`).join(''):'<div class="empty">لم تتم إضافة بنوك بعد.</div>'}<div class="setting-row" style="margin-top:10px"><span>تصنيفات المصروفات</span><button class="mini" onclick="categoryModal()">＋ إضافة تصنيف</button></div>${db.categories.map(c=>`<div class="bank-row"><span>${esc(c)}</span><span class="pill">مصروف</span></div>`).join('')}</div><div class="setting-title">إدارة العمليات</div><div class="card"><div class="actions"><button class="btn danger wide" onclick="nav('delete-one')">حذف عملية واحدة</button><button class="btn danger wide" onclick="deleteAll()">حذف جميع العمليات</button></div></div>`}
function changeFont(v){db.fontSize=v;save();setFont();render('settings');toast('تم تغيير حجم الخط','success')}
function currencyModal(add){
    const body = add
    ? `
        ${field('رمز العملة','cCode','text','مثال: ر.ي')}
        ${field('اسم العملة','cName','text','مثال: الريال اليمني')}
        <button type="button" class="wide primary" onclick="addCurrency()">
            إضافة العملة
        </button>
      `
    : `
        <div class="currency-list">
        ${db.currencies.map(c => `
            <div class="currency-item">
                <div class="currency-info">
                    <b>${esc(c.name)}</b>
                    <span>${esc(c.code)}</span>
                    ${c.code===db.mainCurrency
                        ? '<small class="main-badge">العملة الرئيسية</small>'
                        : ''}
                </div>

                <div class="currency-actions">
                    <button
                        class="mini"
                        onclick="editCurrency('${esc(c.code)}')">
                        تعديل
                    </button>

                    <button
                        class="mini currency-delete"
                        onclick="deleteCurrency('${esc(c.code)}')">
                        حذف
                    </button>
                </div>
            </div>
        `).join('')}
        </div>
      `;

    openModal(
        add ? 'إضافة عملة' : 'إدارة العملات',
        body
    );
}
function saveCurrencyEdit(oldCode){

    const code =
        (document.getElementById('editCode')?.value || '').trim();

    const name =
        (document.getElementById('editName')?.value || '').trim();

    if(!code)
        return toast('فشل التعديل: أدخل رمز العملة','error');

    if(!name)
        return toast('فشل التعديل: أدخل اسم العملة','error');

    const duplicateCode = db.currencies.some(
        c => c.code === code && c.code !== oldCode
    );

    if(duplicateCode)
        return toast(
            'فشل التعديل: رمز العملة مستخدم بالفعل',
            'error'
        );

    const duplicateName = db.currencies.some(
        c =>
            c.name.trim().toLowerCase() === name.toLowerCase()
            && c.code !== oldCode
    );

    if(duplicateName)
        return toast(
            'فشل التعديل: اسم العملة مستخدم بالفعل',
            'error'
        );

    const currency =
        db.currencies.find(c => c.code === oldCode);

    if(!currency)
        return toast('فشل التعديل: العملة غير موجودة','error');

    currency.code = code;
    currency.name = name;

    /*
      إذا كانت العملة المعدلة هي العملة الرئيسية،
      ننقل العملة الرئيسية إلى الرمز الجديد.
    */
    if(db.mainCurrency === oldCode){
        db.mainCurrency = code;
    }

    save();
    closeModal();
    render('settings');

    toast('تم تعديل العملة بنجاح','success');
}
function deleteCurrency(code){

    const currency =
        db.currencies.find(c => c.code === code);

    if(!currency)
        return toast('فشل الحذف: العملة غير موجودة','error');

    if(code === db.mainCurrency){
        return toast(
            'لا يمكن حذف العملة الرئيسية. ثبّت عملة أخرى أولًا.',
            'error'
        );
    }

    const used =
        db.transactions.some(t => t.currency === code);

    if(used){
        return toast(
            'لا يمكن حذف العملة لأنها مستخدمة في عمليات مسجلة',
            'error'
        );
    }

    if(db.currencies.length <= 1){
        return toast(
            'يجب أن تبقى عملة واحدة على الأقل',
            'error'
        );
    }

    if(!confirm(`هل تريد حذف العملة "${currency.name}"؟`))
        return;

    db.currencies =
        db.currencies.filter(c => c.code !== code);

    save();

    closeModal();
    render('settings');

    toast('تم حذف العملة بنجاح','success');
}
function addCurrency(){
 const code=(document.getElementById('cCode')?.value||'').trim();
 
 const name=(document.getElementById('cName')?.value||'').trim();
 if(!code)return toast('فشل الإضافة: أدخل رمز العملة','error');
 if(!name)return toast('فشل الإضافة: اكتب اسم العملة','error');
 if(db.currencies.some(c=>c.code.toUpperCase()===code))return toast('فشل الإضافة: رمز العملة موجود بالفعل','error');
 if(db.currencies.some(c=>c.name.trim().toLowerCase()===name.toLowerCase()))return toast('فشل الإضافة: اسم العملة موجود بالفعل','error');
 db.currencies.push({code,name});save();closeModal();render('settings');toast(`تمت إضافة العملة ${code} بنجاح`,'success');
}
function setMainCurrency(c){
 if(!db.currencies.some(x=>x.code===c))return toast('فشل التثبيت: العملة غير موجودة','error');
 db.mainCurrency=c;save();closeModal();render('settings');toast(`تم تثبيت ${c} كعملة رئيسية بنجاح`,'success');
}
function bankModal(){openModal('إدارة البنوك',`${field('اسم البنك','bankName','text','مثال: بنك الكريمي')}<button class="wide primary" onclick="addBank()">إضافة البنك</button><div class="card">${db.banks.length?db.banks.map(b=>`<div class="bank-row"><span>${esc(b)}</span><button class="mini" style="background:#fff0f1;color:#c23f49" onclick="removeBank('${esc(b)}')">حذف</button></div>`).join(''):'<div class="empty">القائمة فارغة. أضف أول بنك.</div>'}</div>`)}
function addBank(){const n=document.getElementById('bankName').value.trim();if(!n)return toast('اكتب اسم البنك');if(db.banks.some(b=>b.toLowerCase()===n.toLowerCase()))return toast('اسم البنك مكرر');db.banks.push(n);save();closeModal();render(location.hash.slice(1)||'settings');toast('تمت إضافة البنك')}
function removeBank(n){db.banks=db.banks.filter(b=>b!==n);save();bankModal();toast('تم حذف البنك')}
function categoryModal(){openModal('إضافة تصنيف مصروف',`${field('اسم التصنيف','catName','text','مثال: الدكان')}<button class="wide primary" onclick="addCategory()">إضافة التصنيف</button><div class="card">${db.categories.map(c=>`<div class="bank-row"><span>${esc(c)}</span><button class="mini" style="background:#fff0f1;color:#c23f49" onclick="removeCategory('${esc(c)}')">حذف</button></div>`).join('')}</div>`)}
function addCategory(){const n=document.getElementById('catName').value.trim();if(!n)return toast('اكتب اسم التصنيف');if(db.categories.some(c=>c.toLowerCase()===n.toLowerCase()))return toast('التصنيف موجود بالفعل');db.categories.push(n);save();closeModal();render(location.hash.slice(1)||'settings');toast('تمت إضافة التصنيف')}
function removeCategory(n){db.categories=db.categories.filter(c=>c!==n);save();categoryModal();toast('تم حذف التصنيف')}
function openModal(title,body){document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop" id="modal"><div class="modal"><button class="close" onclick="closeModal()">×</button><h3>${title}</h3>${body}</div></div>`)}
function closeModal(){document.getElementById('modal')?.remove()}
function deleteAll(){if(!db.transactions.length)return toast('لا توجد عمليات');if(confirm('حذف جميع العمليات؟ لا يمكن التراجع.')){db.transactions=[];save();render('settings');toast('تم حذف جميع العمليات')}}
function deleteOneScreen(){return `${header('حذف عملية واحدة','settings')}<div class="card"><p class="subtle">اختر العملية المراد حذفها.</p>${db.transactions.length?[...db.transactions].reverse().map(t=>`<label class="account-option"><input type="radio" name="del" value="${t.id}"><span style="flex:1"><b>${t.kind==='income'?'إيراد':t.kind==='expense'?'مصروف':'تحويل داخلي'} · ${money(t.amount)} ${esc(t.currency)}</b><small>${esc(t.date)} · ${esc(t.description||t.toName||t.fromName||'')}</small></span></label>`).join(''):'<div class="empty">لا توجد عمليات.</div>'}<button class="wide danger" onclick="confirmDeleteOne()">حذف العملية المحددة</button></div>`}
function confirmDeleteOne(){const id=document.querySelector('input[name="del"]:checked')?.value;if(!id)return toast('حدد عملية أولًا');if(confirm('هل تريد حذف العملية؟')){db.transactions=db.transactions.filter(t=>t.id!==id);save();nav('settings');toast('تم حذف العملية')}}
function editTx(id){const t=db.transactions.find(x=>x.id===id);if(!t)return;if(t.kind==='income')return editIncome(t);if(t.kind==='expense')return editExpense(t);return toast('تحرير التحويل سيضاف في المرحلة التالية')}
function editIncome(t){openModal('تعديل الإيراد',`${field('المبلغ','edAmount','number','0.00',t.amount)}${field('البيان','edDesc','text','',t.description||'')}<button class="wide primary" onclick="applyEdit('${t.id}','income')">حفظ التعديل</button>`)}
function editExpense(t){openModal('تعديل المصروف',`${field('المبلغ','edAmount','number','0.00',t.amount)}${field('البيان','edDesc','text','',t.description||'')}<button class="wide primary" onclick="applyEdit('${t.id}','expense')">حفظ التعديل</button>`)}
function applyEdit(id){const t=db.transactions.find(x=>x.id===id);if(!t)return;const check=validAmount('edAmount');if(!check.ok)return toast(check.message,'error');t.amount=check.value;t.description=document.getElementById('edDesc').value.trim();save();closeModal();render('transactions');toast('تم تعديل العملية بنجاح','success')}
function render(name){name=name||'home';if(name==='home')screen.innerHTML=dashboard();else if(name==='transactions')screen.innerHTML=transactions();else if(name==='accounts')screen.innerHTML=accounts();else if(name==='income')screen.innerHTML=income();else if(name==='expense')screen.innerHTML=expense();else if(name==='transfer')screen.innerHTML=transfer();else if(name==='new-account')screen.innerHTML=newAccount();else if(name==='settings')screen.innerHTML=settings();else if(name==='delete-one')screen.innerHTML=deleteOneScreen();document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.toggle('active',b.dataset.screen===name))}
render(location.hash.slice(1)||'home');
bindAmountInputs();
const observer=new MutationObserver(()=>bindAmountInputs());
observer.observe(screen,{childList:true,subtree:true});
