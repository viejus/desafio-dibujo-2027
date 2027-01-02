"""Imita lo que la app usa de Supabase: cuentas, tabla donde gana la edición más nueva y fotos por carpeta."""
import http.server,json,re,threading,time,secrets
class M:
  def __init__(s):s.us={};s.tk={};s.rt={};s.pg={};s.ft={};s.caido=False;s.cod={};s.log=[];s.otp={};s.rev=[];s.nom={};s.cambio={}
B=M()
class H(http.server.BaseHTTPRequestHandler):
  protocol_version='HTTP/1.1'
  def log_message(s,*a):pass
  def r(s,c,d=None,raw=None,ct='application/json'):
    b=raw if raw is not None else json.dumps(d).encode();s.send_response(c)
    for k,v in(('Access-Control-Allow-Origin','*'),('Access-Control-Allow-Headers','*,authorization,apikey,content-type'),('Access-Control-Allow-Methods','*,DELETE'),('Content-Type',ct),('Content-Length',str(len(b)))):s.send_header(k,v)
    s.end_headers();s.wfile.write(b)
  def do_OPTIONS(s):s.r(200,{})
  def ses(s,u):
    a,r=secrets.token_hex(8),secrets.token_hex(8);B.tk[a]=u;B.rt[r]=u;s.r(200,{'access_token':a,'refresh_token':r,'expires_in':3600,'user':{'id':B.us[u][1],'email':u,'user_metadata':{'usuario':B.nom.get(B.us[u][1],u.split('@')[0])}}})
  def go(s):
    n=int(s.headers.get('Content-Length')or 0);b=s.rfile.read(n);p=s.path;B.log.append((s.command,p.split('?')[0][:40]));m=s.command
    if B.caido:return s.r(503,{})
    if not s.headers.get('apikey'):return s.r(401,{})
    J=lambda:json.loads(b)
    if p=='/functions/v1/revisar':
      u=B.tk.get((s.headers.get('Authorization')or'')[7:])
      if u not in B.us:return s.r(401,{'error':'sesion'})
      d=J();x=f"{B.us[u][1]}/{d['foto']}.jpg"
      if x not in B.ft:return s.r(404,{'error':'foto'})
      B.rev.append(d['consigna']);return s.r(200,{'cumple':False,'se_ve':'una canilla.'}) if len(B.rev)<2 else s.r(429,{'error':'limite'})
    if p=='/functions/v1/cuenta':
      d=J();E=lambda n:n+'@cuentas.viejus.github.io'
      nc=lambda e:B.cod.__setitem__(e,secrets.token_hex(8).upper()) or '-'.join(re.findall('.{4}',B.cod[e]))
      if d['accion']=='crear':
        e=E(d['usuario'])
        if e in B.us:return s.r(409,{'error':'existe'})
        h=secrets.token_hex(16);B.us[e]=(d['clave'],f'{h[:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:]}');return s.r(200,{'ok':True,'codigo':nc(e)})
      if d['accion']=='recuperar':
        e=E(d['usuario'])
        if e not in B.us or B.cod.get(e)!=d['codigo']:return s.r(400,{'error':'codigo'})
        B.us[e]=(d['clave'],B.us[e][1]);B.tk={k:v for k,v in B.tk.items() if v!=e};B.rt={k:v for k,v in B.rt.items() if v!=e};return s.r(200,{'ok':True,'codigo':nc(e)})
      if d['accion']=='alta':
        h=secrets.token_hex(16);B.us.setdefault(d['email'],(secrets.token_hex(8),f'{h[:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:]}'));return s.r(200,{'ok':True})
      u=B.tk.get((s.headers.get('Authorization')or'')[7:])
      if u not in B.us:return s.r(401,{'error':'sesion'})
      if d['actual']!=B.us[u][0]:return s.r(400,{'error':'actual'})
      if d['accion']=='codigo':return s.r(200,{'ok':True,'codigo':nc(u)})
      if d['accion']=='cambiar':
        B.us[u]=(d['clave'],B.us[u][1]);B.tk={k:v for k,v in B.tk.items() if v!=u};B.rt={k:v for k,v in B.rt.items() if v!=u};return s.r(200,{'ok':True})
      i=B.us[u][1];B.pg.pop(i,0);B.ft={k:v for k,v in B.ft.items() if not k.startswith(i)};del B.us[u];return s.r(200,{'ok':True})
    if p=='/auth/v1/recover':
      e=J()['email']
      if e in B.us:B.otp[e]=f'{secrets.randbelow(10**6):06d}'
      return s.r(200,{})
    if p=='/auth/v1/verify':
      d=J();e=d['email']
      if B.otp.get(e)!=d['token']:return s.r(403,{'error_code':'otp_expired'})
      del B.otp[e]
      if d['type']=='email_change':
        v=B.cambio.pop(e);B.us[e]=B.us.pop(v);B.tk={k:e if x==v else x for k,x in B.tk.items()};B.rt={k:e if x==v else x for k,x in B.rt.items()}
      return s.ses(e)
    if 'grant_type=password' in p:
      d=J();return s.ses(d['email']) if B.us.get(d['email'],(0,))[0]==d['password'] else s.r(400,{'error_code':'invalid_credentials'})
    if 'grant_type=refresh' in p:
      u=B.rt.pop(J()['refresh_token'],None);return s.ses(u) if u in B.us else s.r(400,{})
    u=B.tk.get((s.headers.get('Authorization')or'')[7:])
    # cuenta borrada desde el panel: el token todavía existe, pero la base y la función la rechazan
    if u is not None and u not in B.us:return s.r(403,{'error_code':'user_not_found'}) if p=='/auth/v1/user' else s.r(409,{'code':'23503'})
    if u not in B.us:return s.r(401,{})
    i=B.us[u][1];T=B.pg.setdefault(i,{})
    if p.startswith('/auth/v1/logout'):
      if 'scope=others' in p:
        a=s.headers['Authorization'][7:];B.tk={k:v for k,v in B.tk.items() if v!=u or k==a};B.rt={}
      return s.r(200,{})
    if p=='/auth/v1/user':
      if m=='GET':return s.r(200,{'id':i})
      d=J()
      if 'password' in d:B.us[u]=(d['password'],i)
      else:
        e=d['email']
        if e in B.us:return s.r(422,{'error_code':'email_exists'})
        B.cambio[e]=u;B.nom[i]=u.split('@')[0];B.otp[e]=f'{secrets.randbelow(10**6):06d}'
      return s.r(200,{})
    if p.startswith('/rest/v1/paginas'):return s.r(200,[{'clave':k,'v':v,'act':a} for k,(v,a) in T.items()])
    if p=='/rest/v1/rpc/guardar':
      for c in J()['cambios']:
        if c['clave'] not in T or c['act']>T[c['clave']][1]:T[c['clave']]=(c['v'],c['act'])
      return s.r(200,None)
    if m=='DELETE':
      for x in J()['prefixes']:assert x.startswith(i);B.ft.pop(x,0)
      return s.r(200,[])
    x=p.split('/fotos/')[1];assert x.startswith(i)
    if m=='POST':
      assert re.fullmatch(r'[0-9a-f-]{36}/foto-[0-9]{13}-[a-z0-9]{1,8}\.jpg',x),x
      if x in B.ft:return s.r(400,{'statusCode':'409','error':'Duplicate'})
      B.ft[x]=b;return s.r(200,{'Key':x})
    return s.r(200,raw=B.ft[x],ct='image/jpeg') if x in B.ft else s.r(400,{'statusCode':'404'})
  do_GET=do_POST=do_DELETE=do_PUT=go

