---
id: objects
title: Objects
slug: objects
sidebar_position: 3
---

## Bibliography



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
bibliography<br />
<a href="/docs/api/unions#bibliographybibliography"><code>[BibliographyBibliography]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## BibliographyBibliographyReference



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
key<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
titleShort<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
originalTitle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
language<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
authors<br />
<a href="/docs/api/unions#bibliographybibliographyreferenceauthors"><code>[BibliographyBibliographyReferenceAuthors]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
editors<br />
<a href="/docs/api/unions#bibliographybibliographyreferenceeditors"><code>[BibliographyBibliographyReferenceEditors]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translators<br />
<a href="/docs/api/unions#bibliographybibliographyreferencetranslators"><code>[BibliographyBibliographyReferenceTranslators]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
containerAuthors<br />
<a href="/docs/api/unions#bibliographybibliographyreferencecontainerauthors"><code>[BibliographyBibliographyReferenceContainerAuthors]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
collectionEditors<br />
<a href="/docs/api/unions#bibliographybibliographyreferencecollectioneditors"><code>[BibliographyBibliographyReferenceCollectionEditors]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
issued<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
originalDate<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
availableDate<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
submitted<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
accessed<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
containerTitle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
containerTitleShort<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
collectionTitle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
collectionNumber<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
volume<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
volumeTitle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
volumeTitleShort<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
numberOfVolumes<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
issue<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
chapterNumber<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
section<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
part<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
page<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
numberOfPages<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
publisher<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
publisherPlace<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
originalPublisher<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
originalPublisherPlace<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edition<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
genre<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
number<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
medium<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
version<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
status<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
eventTitle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
eventPlace<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
eventDate<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
authority<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
jurisdiction<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
doi<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
isbn<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
issn<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
pmid<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
pmcid<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
url<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
archive<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
archiveCollection<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
archiveLocation<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
archivePlace<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
callNumber<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
abstract<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
note<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
cslJson<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## BibliographyBibliographyReferenceAuthorsContributor



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
family<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
given<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
literal<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
suffix<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
nonDroppingParticle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
droppingParticle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## BibliographyBibliographyReferenceCollectionEditorsContributor



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
family<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
given<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
literal<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
suffix<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
nonDroppingParticle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
droppingParticle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## BibliographyBibliographyReferenceContainerAuthorsContributor



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
family<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
given<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
literal<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
suffix<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
nonDroppingParticle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
droppingParticle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## BibliographyBibliographyReferenceEditorsContributor



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
family<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
given<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
literal<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
suffix<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
nonDroppingParticle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
droppingParticle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## BibliographyBibliographyReferenceTranslatorsContributor



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
family<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
given<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
literal<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
suffix<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
nonDroppingParticle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
droppingParticle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## BibliographyConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#bibliographyconnectionedges"><code>[BibliographyConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## BibliographyConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#bibliography"><code>Bibliography</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Chatbot



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
enabled<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
provider<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
webllm<br />
<a href="/docs/api/objects#chatbotwebllm"><code>ChatbotWebllm</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
remote<br />
<a href="/docs/api/objects#chatbotremote"><code>ChatbotRemote</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
ui<br />
<a href="/docs/api/objects#chatbotui"><code>ChatbotUi</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translations<br />
<a href="/docs/api/unions#chatbottranslations"><code>[ChatbotTranslations]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ChatbotConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#chatbotconnectionedges"><code>[ChatbotConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ChatbotConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#chatbot"><code>Chatbot</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ChatbotRemote



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
endpoint<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ChatbotTranslationsTranslation



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lang<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
launcherLabel<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
welcomeMessage<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
webllmSystemPrompt<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
remoteSystemPrompt<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ChatbotUi



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
position<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ChatbotWebllm



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
model<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Collection



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
slug<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
path<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
format<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
matches<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
templates<br />
<a href="/docs/api/scalars#json"><code>[JSON]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
fields<br />
<a href="/docs/api/scalars#json"><code>[JSON]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
documents<br />
<a href="/docs/api/objects#documentconnection"><code>DocumentConnection!</code></a>
</td>
<td>


<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
before<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
after<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
first<br />
<a href="/docs/api/scalars#float"><code>Float</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
last<br />
<a href="/docs/api/scalars#float"><code>Float</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
sort<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
filter<br />
<a href="/docs/api/inputObjects#documentfilter"><code>DocumentFilter</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
folder<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

</td>
</tr>
</tbody>
</table>

## Conditions



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
categories<br />
<a href="/docs/api/objects#conditionscategories"><code>[ConditionsCategories]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ConditionsCategories



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
conditions<br />
<a href="/docs/api/objects#conditionscategoriesconditions"><code>[ConditionsCategoriesConditions]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ConditionsCategoriesConditions



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
condition<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
active<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ConditionsConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#conditionsconnectionedges"><code>[ConditionsConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ConditionsConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#conditions"><code>Conditions</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Dashboards



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
statusBar<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
dashboard1<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
contentReuseDashboard<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
mediaDashboard<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translationDashboard<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## DashboardsConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#dashboardsconnectionedges"><code>[DashboardsConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## DashboardsConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#dashboards"><code>Dashboards</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Doc



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
lastmod<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
modifiedBy<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
body<br />
<a href="/docs/api/scalars#richtext"><code>RichText</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
conditions<br />
<a href="/docs/api/scalars#string"><code>[String]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
slug<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
tags<br />
<a href="/docs/api/scalars#string"><code>[String]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
draft<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
review<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translate<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
approved<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
published<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
unlisted<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## DocConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#docconnectionedges"><code>[DocConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## DocConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#doc"><code>Doc</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## DocumentConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#documentconnectionedges"><code>[DocumentConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## DocumentConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/unions#documentnode"><code>DocumentNode</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Folder



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
path<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Generated



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## GeneratedConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#generatedconnectionedges"><code>[GeneratedConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## GeneratedConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#generated"><code>Generated</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## GlossaryTerms



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
glossaryTerms<br />
<a href="/docs/api/unions#glossarytermsglossaryterms"><code>[GlossaryTermsGlossaryTerms]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## GlossaryTermsConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#glossarytermsconnectionedges"><code>[GlossaryTermsConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## GlossaryTermsConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#glossaryterms"><code>GlossaryTerms</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## GlossaryTermsGlossaryTermsGlossaryTerm



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
key<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translations<br />
<a href="/docs/api/unions#glossarytermsglossarytermsglossarytermtranslations"><code>[GlossaryTermsGlossaryTermsGlossaryTermTranslations]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## GlossaryTermsGlossaryTermsGlossaryTermTranslationsTranslation



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lang<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
term<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
definition<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Homepage



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_warning<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translations<br />
<a href="/docs/api/unions#homepagetranslations"><code>[HomepageTranslations]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
blocks<br />
<a href="/docs/api/unions#homepageblocks"><code>[HomepageBlocks]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageBlocksFeatures



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
items<br />
<a href="/docs/api/objects#homepageblocksfeaturesitems"><code>[HomepageBlocksFeaturesItems]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translations<br />
<a href="/docs/api/unions#homepageblocksfeaturestranslations"><code>[HomepageBlocksFeaturesTranslations]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageBlocksFeaturesItems



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
image<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
document<br />
<a href="/docs/api/unions#homepageblocksfeaturesitemsdocument"><code>HomepageBlocksFeaturesItemsDocument</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translations<br />
<a href="/docs/api/unions#homepageblocksfeaturesitemstranslations"><code>[HomepageBlocksFeaturesItemsTranslations]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageBlocksFeaturesItemsTranslationsTranslation



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lang<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/api/scalars#richtext"><code>RichText</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageBlocksFeaturesTranslationsTranslation



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lang<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
subtitle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageBlocksHero



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
document<br />
<a href="/docs/api/unions#homepageblocksherodocument"><code>HomepageBlocksHeroDocument</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
secondaryButtonLink<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
showHeroCard<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
heroCardFeatures<br />
<a href="/docs/api/objects#homepageblocksheroherocardfeatures"><code>[HomepageBlocksHeroHeroCardFeatures]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translations<br />
<a href="/docs/api/unions#homepageblocksherotranslations"><code>[HomepageBlocksHeroTranslations]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageBlocksHeroHeroCardFeatures



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
translations<br />
<a href="/docs/api/unions#homepageblocksheroherocardfeaturestranslations"><code>[HomepageBlocksHeroHeroCardFeaturesTranslations]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageBlocksHeroHeroCardFeaturesTranslationsTranslation



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lang<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
feature<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageBlocksHeroTranslationsTranslation



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lang<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
subtitle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
documentLabel<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
secondaryButtonText<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
heroCardTitle<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
heroCardFeaturesLabel<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageBlocksYouTubeEmbed



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
url<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translations<br />
<a href="/docs/api/unions#homepageblocksyoutubeembedtranslations"><code>[HomepageBlocksYouTubeEmbedTranslations]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageBlocksYouTubeEmbedTranslationsTranslation



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lang<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
caption<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#homepageconnectionedges"><code>[HomepageConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#homepage"><code>Homepage</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## HomepageTranslationsTranslation



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lang<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## I18n



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
lastmod<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
modifiedBy<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
body<br />
<a href="/docs/api/scalars#richtext"><code>RichText</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
conditions<br />
<a href="/docs/api/scalars#string"><code>[String]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
slug<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
tags<br />
<a href="/docs/api/scalars#string"><code>[String]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
draft<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
review<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translate<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
approved<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
published<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
unlisted<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## I18nConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#i18nconnectionedges"><code>[I18nConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## I18nConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#i18n"><code>I18n</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Media



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
media<br />
<a href="/docs/api/objects#mediamedia"><code>[MediaMedia]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## MediaConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#mediaconnectionedges"><code>[MediaConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## MediaConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#media"><code>Media</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## MediaMedia



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
filename<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
path<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
size<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
dimensions<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
lastModified<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## PageInfo



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
hasPreviousPage<br />
<a href="/docs/api/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
hasNextPage<br />
<a href="/docs/api/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
startCursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
endCursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Pages



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
body<br />
<a href="/docs/api/scalars#richtext"><code>RichText</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## PagesConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#pagesconnectionedges"><code>[PagesConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## PagesConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#pages"><code>Pages</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Post



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
lastmod<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
authors<br />
<a href="/docs/api/objects#postauthors"><code>[PostAuthors]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
date<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
tags<br />
<a href="/docs/api/scalars#string"><code>[String]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
body<br />
<a href="/docs/api/scalars#richtext"><code>RichText</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## PostAuthors



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
url<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
image_url<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## PostConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#postconnectionedges"><code>[PostConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## PostConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#post"><code>Post</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Settings



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_warning<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
tagline<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
favicon<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
graphql<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
colorMode<br />
<a href="/docs/api/objects#settingscolormode"><code>SettingsColorMode</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
footer<br />
<a href="/docs/api/objects#settingsfooter"><code>SettingsFooter</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
github<br />
<a href="/docs/api/objects#settingsgithub"><code>SettingsGithub</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
languages<br />
<a href="/docs/api/objects#settingslanguages"><code>SettingsLanguages</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
logo<br />
<a href="/docs/api/objects#settingslogo"><code>SettingsLogo</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
openapi<br />
<a href="/docs/api/objects#settingsopenapi"><code>SettingsOpenapi</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
prism<br />
<a href="/docs/api/objects#settingsprism"><code>SettingsPrism</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
url<br />
<a href="/docs/api/objects#settingsurl"><code>SettingsUrl</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
navbar<br />
<a href="/docs/api/objects#settingsnavbar"><code>[SettingsNavbar]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
sidebarHideable<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
showReadingTime<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
calsTables<br />
<a href="/docs/api/objects#settingscalstables"><code>SettingsCalsTables</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
citations<br />
<a href="/docs/api/objects#settingscitations"><code>SettingsCitations</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsCalsTables



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
align<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsCitations



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
bibliographyPage<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
includeUncited<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
style<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
englishLocale<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
pageTitles<br />
<a href="/docs/api/objects#settingscitationspagetitles"><code>[SettingsCitationsPageTitles]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsCitationsPageTitles



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
language<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsColorMode



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
defaultMode<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
disableSwitch<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
respectPrefersColorScheme<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#settingsconnectionedges"><code>[SettingsConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#settings"><code>Settings</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsFooter



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
style<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
links<br />
<a href="/docs/api/objects#settingsfooterlinks"><code>[SettingsFooterLinks]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
copyright<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsFooterLinks



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
items<br />
<a href="/docs/api/unions#settingsfooterlinksitems"><code>[SettingsFooterLinksItems]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsFooterLinksItemsBlog



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsFooterLinksItemsExternal



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
href<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsFooterLinksItemsInternal



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
to<br />
<a href="/docs/api/unions#settingsfooterlinksitemsinternalto"><code>SettingsFooterLinksItemsInternalTo</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsGithub



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
projectName<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
organizationName<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsLanguages



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
supported<br />
<a href="/docs/api/objects#settingslanguagessupported"><code>[SettingsLanguagesSupported]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
default<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsLanguagesSupported



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
code<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsLogo



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
alt<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
src<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsNavbar



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
link<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docLink<br />
<a href="/docs/api/unions#settingsnavbardoclink"><code>SettingsNavbarDocLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
pageLink<br />
<a href="/docs/api/unions#settingsnavbarpagelink"><code>SettingsNavbarPageLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
externalLink<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
manualPath<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docId<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
position<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
items<br />
<a href="/docs/api/objects#settingsnavbaritems"><code>[SettingsNavbarItems]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsNavbarItems



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
link<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docLink<br />
<a href="/docs/api/unions#settingsnavbaritemsdoclink"><code>SettingsNavbarItemsDocLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
pageLink<br />
<a href="/docs/api/unions#settingsnavbaritemspagelink"><code>SettingsNavbarItemsPageLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
externalLink<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
manualPath<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docId<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
position<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
items<br />
<a href="/docs/api/objects#settingsnavbaritemsitems"><code>[SettingsNavbarItemsItems]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsNavbarItemsItems



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
link<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docLink<br />
<a href="/docs/api/unions#settingsnavbaritemsitemsdoclink"><code>SettingsNavbarItemsItemsDocLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
pageLink<br />
<a href="/docs/api/unions#settingsnavbaritemsitemspagelink"><code>SettingsNavbarItemsItemsPageLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
externalLink<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
manualPath<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docId<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
position<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsOpenapi



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
apis<br />
<a href="/docs/api/objects#settingsopenapiapis"><code>[SettingsOpenapiApis]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
languageTabs<br />
<a href="/docs/api/scalars#string"><code>[String]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsOpenapiApis



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
specPath<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
outputDir<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
downloadUrl<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
groupPathsBy<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
categoryLinkSource<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsPrism



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
additionalLanguages<br />
<a href="/docs/api/scalars#string"><code>[String]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
magicComments<br />
<a href="/docs/api/objects#settingsprismmagiccomments"><code>[SettingsPrismMagicComments]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
theme<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
darkTheme<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsPrismMagicComments



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
className<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
line<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
block<br />
<a href="/docs/api/objects#settingsprismmagiccommentsblock"><code>SettingsPrismMagicCommentsBlock</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsPrismMagicCommentsBlock



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
end<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SettingsUrl



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
siteUrl<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
baseUrl<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
trailingSlash<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Sidebar



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_warning<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
items<br />
<a href="/docs/api/unions#sidebaritems"><code>[SidebarItems]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#sidebarconnectionedges"><code>[SidebarConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#sidebar"><code>Sidebar</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsAutogenerated



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
dirName<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategory



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
link<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docLink<br />
<a href="/docs/api/unions#sidebaritemscategorydoclink"><code>SidebarItemsCategoryDocLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
items<br />
<a href="/docs/api/unions#sidebaritemscategoryitems"><code>[SidebarItemsCategoryItems]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsAutogenerated



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
dirName<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategory



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
link<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docLink<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategorydoclink"><code>SidebarItemsCategoryItemsCategoryDocLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
items<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitems"><code>[SidebarItemsCategoryItemsCategoryItems]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsAutogenerated



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
dirName<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategory



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
link<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docLink<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategorydoclink"><code>SidebarItemsCategoryItemsCategoryItemsCategoryDocLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
items<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategoryitems"><code>[SidebarItemsCategoryItemsCategoryItemsCategoryItems]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsAutogenerated



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
dirName<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategory



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
link<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docLink<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategoryitemscategorydoclink"><code>SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryDocLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
items<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategoryitemscategoryitems"><code>[SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItems]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsAutogenerated



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
dirName<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategory



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
link<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docLink<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategoryitemscategoryitemscategorydoclink"><code>SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryDocLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
items<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategoryitemscategoryitemscategoryitems"><code>[SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItems]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsAutogenerated



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
dirName<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategory



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
link<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
docLink<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategoryitemscategoryitemscategoryitemscategorydoclink"><code>SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryDocLink</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
items<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategoryitemscategoryitemscategoryitemscategoryitems"><code>[SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItems]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsAutogenerated



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
dirName<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsDoc



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
document<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategoryitemscategoryitemscategoryitemscategoryitemsdocdocument"><code>SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsDocDocument!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsLink



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
href<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsDoc



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
document<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategoryitemscategoryitemscategoryitemsdocdocument"><code>SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsDocDocument!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsLink



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
href<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsDoc



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
document<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategoryitemscategoryitemsdocdocument"><code>SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsDocDocument!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsCategoryItemsLink



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
href<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsDoc



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
document<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemscategoryitemsdocdocument"><code>SidebarItemsCategoryItemsCategoryItemsCategoryItemsDocDocument!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsCategoryItemsLink



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
href<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsDoc



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
document<br />
<a href="/docs/api/unions#sidebaritemscategoryitemscategoryitemsdocdocument"><code>SidebarItemsCategoryItemsCategoryItemsDocDocument!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsCategoryItemsLink



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
href<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsDoc



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
document<br />
<a href="/docs/api/unions#sidebaritemscategoryitemsdocdocument"><code>SidebarItemsCategoryItemsDocDocument!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsCategoryItemsLink



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
href<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsDoc



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
document<br />
<a href="/docs/api/unions#sidebaritemsdocdocument"><code>SidebarItemsDocDocument!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SidebarItemsLink



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
href<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Snippets



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
lastmod<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
body<br />
<a href="/docs/api/scalars#richtext"><code>RichText</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SnippetsConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#snippetsconnectionedges"><code>[SnippetsConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SnippetsConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#snippets"><code>Snippets</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SystemInfo



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
filename<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
basename<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
hasReferences<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
breadcrumbs<br />
<a href="/docs/api/scalars#string"><code>[String!]!</code></a>
</td>
<td>


<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
excludeExtension<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

</td>
</tr>
<tr>
<td>
path<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
relativePath<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
extension<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
template<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
collection<br />
<a href="/docs/api/objects#collection"><code>Collection!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Taxonomy



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
taxonomy<br />
<a href="/docs/api/objects#taxonomytaxonomy"><code>[TaxonomyTaxonomy]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## TaxonomyConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#taxonomyconnectionedges"><code>[TaxonomyConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## TaxonomyConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#taxonomy"><code>Taxonomy</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## TaxonomyTaxonomy



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
tag<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
children<br />
<a href="/docs/api/objects#taxonomytaxonomychildren"><code>[TaxonomyTaxonomyChildren]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## TaxonomyTaxonomyChildren



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
tag<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
children<br />
<a href="/docs/api/objects#taxonomytaxonomychildrenchildren"><code>[TaxonomyTaxonomyChildrenChildren]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## TaxonomyTaxonomyChildrenChildren



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
tag<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Theme



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
_warning<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
colors<br />
<a href="/docs/api/objects#themecolors"><code>ThemeColors</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
darkColors<br />
<a href="/docs/api/objects#themedarkcolors"><code>ThemeDarkColors</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
typography<br />
<a href="/docs/api/objects#themetypography"><code>ThemeTypography</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
layout<br />
<a href="/docs/api/objects#themelayout"><code>ThemeLayout</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
customCSS<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ThemeColors



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
primary<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryDark<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryDarker<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryDarkest<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryLight<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryLighter<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryLightest<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
footerBackground<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
highlightedCodeLineBackground<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ThemeConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#themeconnectionedges"><code>[ThemeConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ThemeConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#theme"><code>Theme</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ThemeDarkColors



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
primary<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryDark<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryDarker<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryDarkest<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryLight<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryLighter<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
primaryLightest<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
footerBackground<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
highlightedCodeLineBackground<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ThemeLayout



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
globalRadius<br />
<a href="/docs/api/scalars#float"><code>Float</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
buttonRadius<br />
<a href="/docs/api/scalars#float"><code>Float</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
cardRadius<br />
<a href="/docs/api/scalars#float"><code>Float</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
navbarHeight<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## ThemeTypography



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
baseFontFamily<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
monospaceFontFamily<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
codeFontSize<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Urls



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
linkHealthDashboard<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
urls<br />
<a href="/docs/api/unions#urlsurls"><code>[UrlsUrls]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## UrlsConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#urlsconnectionedges"><code>[UrlsConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## UrlsConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#urls"><code>Urls</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## UrlsUrlsUrlEntry



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
key<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
url<br />
<a href="/docs/api/unions#urlsurlsurlentryurl"><code>[UrlsUrlsUrlEntryUrl]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
defaultText<br />
<a href="/docs/api/unions#urlsurlsurlentrydefaulttext"><code>[UrlsUrlsUrlEntryDefaultText]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## UrlsUrlsUrlEntryDefaultTextTextTranslation



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lang<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
text<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## UrlsUrlsUrlEntryUrlUrlTranslation



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lang<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
url<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## VariableSets



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
variableSets<br />
<a href="/docs/api/objects#variablesetsvariablesets"><code>[VariableSetsVariableSets]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## VariableSetsConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#variablesetsconnectionedges"><code>[VariableSetsConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## VariableSetsConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#variablesets"><code>VariableSets</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## VariableSetsVariableSets



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
variables<br />
<a href="/docs/api/objects#variablesetsvariablesetsvariables"><code>[VariableSetsVariableSetsVariables]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## VariableSetsVariableSetsVariables



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
key<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
translations<br />
<a href="/docs/api/objects#variablesetsvariablesetsvariablestranslations"><code>[VariableSetsVariableSetsVariablesTranslations]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## VariableSetsVariableSetsVariablesTranslations



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lang<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
value<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## Wiki



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Node](/docs/api/interfaces#node)
- [Document](/docs/api/interfaces#document)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
help<br />
<a href="/docs/api/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
lastmod<br />
<a href="/docs/api/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
body<br />
<a href="/docs/api/scalars#richtext"><code>RichText</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/api/scalars#id"><code>ID!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_sys<br />
<a href="/docs/api/objects#systeminfo"><code>SystemInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
_values<br />
<a href="/docs/api/scalars#json"><code>JSON!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## WikiConnection



<p style={{ marginBottom: "0.4em" }}><strong>Implements</strong></p>

- [Connection](/docs/api/interfaces#connection)

<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageInfo<br />
<a href="/docs/api/objects#pageinfo"><code>PageInfo!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
totalCount<br />
<a href="/docs/api/scalars#float"><code>Float!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
edges<br />
<a href="/docs/api/objects#wikiconnectionedges"><code>[WikiConnectionEdges]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## WikiConnectionEdges



<p style={{ marginBottom: "0.4em" }}><strong>Fields</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
cursor<br />
<a href="/docs/api/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
node<br />
<a href="/docs/api/objects#wiki"><code>Wiki</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

