/* Laman ng bawat blog post. Dito ka lang mag-e-edit.
   Ang key = slug ng blog post (maliliit na letra, "-" kapalit ng space).
   Hal. "How I Dropped Out" -> 'how-i-dropped-out'

   Mga field:
   - title:     Pamagat ng post (string)
   - date:      Petsa (string, hal. 'Dec 2026')
   - tag:       Category/tag (string, hal. 'Career', 'Dev', 'AI')
   - summary:   Short description para sa listahan (string)
   - content:   Array ng paragraphs (string[]) — bawat string = isang <p>
   - image:     Optional hero image path (string, hal. 'images/blog/post-1.jpg')

   Lahat ng field ay optional maliban sa title. */

window.BLOGS = {
  'my-first-line-of-code': {
    title: 'My First Line of Code',
    date: 'Sep 1, 2026',
    tag: 'Dev',
    image: 'images/sign-in.jpg',
    summary: 'I still remember the first time something I typed into a text editor actually worked. It wasn\'t impressive. But it changed everything.',
    content: [
      'It was 2022. I was sitting in front of a laptop with a YouTube tutorial paused on the screen. The task was simple: make text appear on a webpage using HTML.',
      'I typed <h1>Hello World</h1>, saved the file, opened it in a browser, and there it was. Big, bold, ugly text. Mine.',
      'I know that sounds like nothing. But in that moment something clicked. I had made a computer do something. Not through a drag-and-drop interface or a template — I had written instructions and the machine had followed them.',
      'That feeling is hard to explain to someone who hasn\'t experienced it. It\'s the same feeling as teaching yourself a magic trick and then pulling it off. You know exactly how it works, and that makes it more impressive to you, not less.',
      'The code was bad. The HTML was probably missing a doctype. The CSS I wrote next was inline styles on everything. But I was hooked.',
      'Three years later I\'m building production systems for US law firms, running a developer community, and teaching others how to feel that same click. It all started with one line.'
    ]
  }

  // Magdagdag ng blog post:
  // , 'your-post-slug': { title: '...', date: '...', tag: '...', image: '', summary: '...', content: ['...'] }
};
