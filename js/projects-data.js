/* Laman ng bawat project page. Dito ka lang mag-e-edit.
   Ang key = title ng project, maliliit na letra at "-" kapalit ng space at simbolo.
   Hal. "SHLF Intake CRM" -> 'shlf-intake-crm', "Which AI?" -> 'which-ai'
   Mga screenshot: ilagay sa images/projects/<key>/ tapos ilista ang filenames sa "images".
   Lahat ng field ay optional: kapag wala, hindi lalabas ang section na iyon. */
window.PROJECTS = {
  'shlf-intake-crm': {
    client: { name: 'Client name', meta: 'Industry', logo: '' },   // logo: hal. 'images/projects/shlf-intake-crm/logo.jpg'
    thumb: '',   // maliit na image sa listahan, para sa mga project na wala pa
    visit: '',                                                     // URL ng live site
    images: [],                                                    // hal. ['1.jpg', '2.jpg', '3.jpg']
    note: 'UI data is mocked to protect client privacy.',
    overview: [
      'Unang talata: ano ang ginawa mo, para kanino, at anong problema ang nilutas.',
      'Pangalawang talata: paano ito ginagamit mula umpisa hanggang dulo.'
    ],
    features: ['Unang feature', 'Pangalawang feature', 'Pangatlong feature'],
    highlights: ['Isang technical na bagay na ipinagmamalaki mo', 'Isa pa'],
    builtWith: {
      'Frontend': 'Hal. HTML, CSS, JavaScript',
      'Backend & Infrastructure': 'Ilagay ang gamit mo',
      'Integrations': 'Ilagay ang gamit mo'
    }
  }

  // Magdagdag ng project:
  // , 'taskflow': { images: ['1.jpg'], overview: ['...'] }
};