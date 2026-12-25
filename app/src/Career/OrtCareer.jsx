import { useEffect, useMemo, useState } from 'react';
import { Navigate, useOutletContext } from 'react-router-dom';
import { BriefcaseBusiness, ExternalLink, Plus, RefreshCw, Search, Pencil, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useLanguage } from '../i18n/Language';
import './OrtCareer.css';

const stages = [
 ['Enviada','Submitted','green'], ['Requiere tu acción','Your action required','amber'],
 ['Por aplicar','To apply','blue'], ['Por verificar','To verify','gray'],
 ['Entrevista','Interview','purple'], ['Oferta','Offer','green'], ['Descartada','Closed','red'],
];
const empty = { company:'', job_title:'', status:'Por aplicar', next_action:'', job_url:'', applied_on:'' };
const safeUrl = value => { try { const url = new URL(value); return ['https:','http:'].includes(url.protocol) ? url.href : ''; } catch { return ''; } };
export default function OrtCareer(){
 const { user, role } = useOutletContext();
 if(role !== 'super_admin') return <Navigate to="/panel" replace/>;
 return <CareerWorkspace key={user.id} owner={user.id}/>;
}
function CareerWorkspace({owner}){
 const {language} = useLanguage(), en=language==='en';
 const t=(es,english)=>en?english:es;
 const [rows,setRows]=useState([]), [query,setQuery]=useState(''), [filter,setFilter]=useState('all');
 const [loading,setLoading]=useState(true), [revision,setRevision]=useState(0), [error,setError]=useState('');
 const [editing,setEditing]=useState(null), [form,setForm]=useState(empty), [saving,setSaving]=useState(false), [formError,setFormError]=useState('');
 useEffect(()=>{
  let active=true;
  async function load(){
   setLoading(true); setError('');
   try {
    const {data,error}=await supabase.from('personal_job_applications').select('id,company,job_title,status,next_action,job_url,applied_on,created_at').eq('user_id',owner).order('created_at',{ascending:false});
    if(error) throw error;
    if(active) setRows(data || []);
   } catch { if(active) setError('No se pudieron cargar las postulaciones / Could not load applications.'); }
   finally { if(active) setLoading(false); }
  }
  load(); return ()=>{active=false;};
 },[owner,revision]);
 const counts=useMemo(()=>Object.fromEntries(stages.map(([key])=>[key,rows.filter(r=>r.status===key).length])),[rows]);
 const visible=useMemo(()=>rows.filter(r=>(filter==='all'||r.status===filter)&&[r.company,r.job_title,r.next_action].join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())),[rows,filter,query]);
 const label=status=>{const stage=stages.find(s=>s[0]===status);return stage?t(stage[0],stage[1]):status;};
 function start(row){setEditing(row?.id || 'new');setForm(row?{company:row.company,job_title:row.job_title,status:row.status,next_action:row.next_action,job_url:row.job_url,applied_on:row.applied_on||''}:empty);setFormError('');}
 const patch=(key,value)=>setForm(previous=>({...previous,[key]:value}));
 async function save(event){
  event.preventDefault(); if(saving)return;
  if(!form.company.trim()||!form.job_title.trim()){setFormError(t('Completa la empresa y la vacante.','Enter the company and job title.'));return;}
  if(form.job_url.trim()&&!safeUrl(form.job_url.trim())){setFormError(t('Usa un enlace http o https válido.','Use a valid HTTP or HTTPS link.'));return;}
  setSaving(true);setFormError('');
  try {
   const payload={...form,company:form.company.trim(),job_title:form.job_title.trim(),job_url:form.job_url.trim(),applied_on:form.applied_on||null};
   const request=editing==='new'?supabase.from('personal_job_applications').insert({...payload,user_id:owner}):supabase.from('personal_job_applications').update(payload).eq('id',editing).eq('user_id',owner);
   const {data,error}=await request.select('id,company,job_title,status,next_action,job_url,applied_on,created_at').single();
   if(error||!data)throw error||new Error('Save failed');
   setRows(previous=>editing==='new'?[data,...previous]:previous.map(row=>row.id===data.id?data:row));
   setEditing(null);
  }catch{setFormError(t('No se guardó el registro. Inténtalo nuevamente.','The record was not saved. Try again.'));}
  finally{setSaving(false);}
 }
 return <section className="career">
  <header className="career-heading"><div><h2><BriefcaseBusiness size={24}/>{t('Búsqueda de trabajo','Job search')}</h2><p>{t('Seguimiento privado de oportunidades y postulaciones.','Private tracking of opportunities and applications.')}</p></div><button className="career-primary" onClick={()=>start(null)} disabled={loading||!!error||saving}><Plus size={17}/>{t('Nueva oportunidad','New opportunity')}</button></header>
  <div className="career-metrics">
   {[['all',t('Total','Total'),'neutral'],['Enviada',t('Enviadas','Submitted'),'green'],['Requiere tu acción',t('Tu intervención','Your action'),'amber'],['Por verificar',t('Por verificar','To verify'),'gray'],['Descartada',t('Descartadas','Closed'),'red']].map(([id,name,color])=><button key={id} className={'career-metric '+color} aria-pressed={filter===id} onClick={()=>setFilter(id)}><span>{name}</span><strong>{loading||error?'—':id==='all'?rows.length:counts[id]}</strong></button>)}
  </div>
  <div className="career-filters"><label className="career-search"><Search size={17}/><input aria-label={t('Buscar oportunidades','Search opportunities')} value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('Buscar empresa o vacante…','Search company or job…')}/></label><select aria-label={t('Filtrar estado','Filter status')} value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">{t('Todos los estados','All statuses')}</option>{stages.map(([key])=><option key={key} value={key}>{label(key)}</option>)}</select><button className="career-secondary" disabled={loading||saving} onClick={()=>setRevision(n=>n+1)} aria-label={t('Actualizar','Refresh')}><RefreshCw size={17}/></button></div>
  {editing&&<form className="career-form" onSubmit={save}><div className="career-form-head"><h3>{editing==='new'?t('Nueva oportunidad','New opportunity'):t('Editar oportunidad','Edit opportunity')}</h3><button type="button" className="career-secondary" onClick={()=>setEditing(null)} disabled={saving} aria-label={t('Cerrar','Close')}><X size={18}/></button></div><div className="career-fields">
   <label>{t('Empresa','Company')}<input required maxLength={200} value={form.company} onChange={e=>patch('company',e.target.value)}/></label>
   <label>{t('Vacante','Job title')}<input required maxLength={400} value={form.job_title} onChange={e=>patch('job_title',e.target.value)}/></label>
   <label>{t('Estado','Status')}<select value={form.status} onChange={e=>patch('status',e.target.value)}>{stages.map(([key])=><option key={key} value={key}>{label(key)}</option>)}</select></label>
   <label>{t('Fecha de postulación','Application date')}<input type="date" value={form.applied_on} onChange={e=>patch('applied_on',e.target.value)}/></label>
   <label className="career-wide">{t('Enlace de vacante','Job URL')}<input type="url" maxLength={1000} value={form.job_url} onChange={e=>patch('job_url',e.target.value)}/></label>
   <label className="career-wide">{t('Próxima acción','Next action')}<textarea maxLength={4000} rows={3} value={form.next_action} onChange={e=>patch('next_action',e.target.value)}/></label></div>
   {formError&&<p className="career-error" role="alert">{formError}</p>}<button className="career-primary" disabled={saving} type="submit">{saving?t('Guardando…','Saving…'):t('Guardar','Save')}</button></form>}
  {error?<p role="alert" className="career-error">{error}</p>:loading?<p role="status" className="career-empty">{t('Cargando oportunidades…','Loading opportunities…')}</p>:!visible.length?<p className="career-empty">{t('No hay oportunidades para este filtro.','No opportunities match this filter.')}</p>:<div className="career-table"><table><thead><tr><th>{t('Empresa y vacante','Company and job')}</th><th>{t('Estado','Status')}</th><th>{t('Próxima acción','Next action')}</th><th>{t('Fecha','Date')}</th><th>{t('Acciones','Actions')}</th></tr></thead><tbody>{visible.map(row=><tr key={row.id}><td><strong>{row.company}</strong><small>{row.job_title}</small></td><td><span className={'career-pill '+(stages.find(s=>s[0]===row.status)?.[2]||'gray')}>{label(row.status)}</span></td><td>{row.next_action||'—'}</td><td>{row.applied_on||'—'}</td><td><div className="career-actions">{safeUrl(row.job_url)&&<a className="career-secondary" href={safeUrl(row.job_url)} target="_blank" rel="noopener noreferrer" aria-label={t('Abrir vacante','Open job')}><ExternalLink size={16}/></a>}<button className="career-secondary" onClick={()=>start(row)} disabled={saving} aria-label={t('Editar','Edit')+' '+row.company}><Pencil size={16}/></button></div></td></tr>)}</tbody></table></div>}
 </section>;
}
