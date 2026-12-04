# ASSETS TODO — THE UNFOLDING

Every slot below currently renders a labelled placeholder plate. Nothing is
presented as authentic until artist, source and licence are verified.

Recommended dimensions: long edge 2400px for hero plates, 1200px for previews.

| Slot | Art form | File | Needed |
|---|---|---|---|
| sanjhi-ref-01 | Sanjhi (Mathura paper cutting) | /artworks/sanjhi/ref-01.jpg | Licensed or permission-granted image; artist credit; source URL |
| rogan-ref-01 | Rogan (Kutch textile painting) | /artworks/rogan/ref-01.jpg | Same |
| pattachitra-ref-01 | Pattachitra (Odisha narrative painting) | /artworks/pattachitra/ref-01.jpg | Same |
| toda-ref-01 | Toda embroidery (Nilgiris) | /artworks/toda/ref-01.jpg | Same |
| cheriyal-ref-01 | Cheriyal scroll painting (Telangana) | /artworks/cheriyal/ref-01.jpg | Same |

For each accepted image, record in `src/data/artworks.manifest.ts`:
- artist (real name, verified)
- source (URL or institution)
- licence (licensed / permission-granted / public-domain)
- caption

While `status` is `placeholder`, the UI shows "Reference image pending
permission" and a PLACEHOLDER plate with the art form named.
