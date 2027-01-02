def test_referencia_de_animales_solo_en_bichos_con_cabeza(abre):
    g = abre().g
    r = g.evaluate("""async()=>{const m=await import('/js/ideas.js');const si=[],no=[];
      for(let k=0;k<12;k++)for(let p=0;p<31;p++){let f;try{f=m.ficha(k,p)}catch(e){continue}
        f.forEach((x,i)=>{const hay=(x.l||[]).some(([,q])=>q.includes('x6ud'));if(i===3)(hay?si:no).push(x.t);else if(hay)no.push('OTRA:'+x.t)})}
      return[si,no]}""")
    si, no = r
    assert 'Lagartija' in si and 'Carpincho' in si
    assert 'Escarabajo' in no and 'Lagartija' not in no and not [x for x in no if x.startswith('OTRA')]
