<template>
  <div class="infringement">
    <Banner title="侵权投诉" />

    <section class="fp-lattice site-reading-panel">
      <div>
        <p class="text-muted small">最后更新：2026 年 9 月 26 日</p>

        <div class="row mb-4">
          <div class="col-12">
            <h2 class="h4 mb-3">一、"通知—删除"机制</h2>
            <p>本站依据《中华人民共和国民法典》《信息网络传播权保护条例》等法律法规，建立"通知—删除"机制：权利人认为本站内容（包括用户发布的评论、引用的图片与文字等）侵犯其合法权益的，可按本页说明向本站发出侵权通知；经核实构成侵权的，本站将及时删除相关内容，并将处理结果通知投诉人。</p>
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-12">
            <h2 class="h4 mb-3">二、投诉方式</h2>
            <p>请将侵权通知发送至本站唯一受理邮箱：</p>
            <p><a href="mailto:flatpak@jumbotron.cn" class="fs-5"><i class="bi bi-envelope me-2"></i>flatpak@jumbotron.cn</a></p>
            <p class="mb-0">为便于快速定位与处理，请在邮件标题中注明【侵权投诉】。</p>
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-12">
            <h2 class="h4 mb-3">三、投诉通知应包含的内容</h2>
            <p>为提高处理效率，侵权通知请尽量包含以下材料：</p>
            <ul>
              <li><strong>权利人信息</strong>：姓名（或名称）、联系方式；若由代理人投诉，还需提供授权委托证明；</li>
              <li><strong>权属证明</strong>：版权登记证书、创作证明、授权文件等能证明权利归属的材料；</li>
              <li><strong>侵权内容定位</strong>：本站上被投诉内容的具体网页链接（URL）及对侵权情形的描述；</li>
              <li><strong>明确诉求</strong>：要求删除或断开链接的具体范围；</li>
              <li><strong>真实性声明</strong>：投诉人声明通知所述信息真实、有效，并愿意承担因不实通知产生的一切法律责任。</li>
            </ul>
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-12">
            <h2 class="h4 mb-3">四、处理流程与时限</h2>
            <ol>
              <li>本站收到投诉通知后将进行形式审查，材料不全的会一次性告知需补充的内容；</li>
              <li>经核实构成侵权的，本站将<strong>及时删除</strong>被投诉内容，通常在核实完成后 <strong>3 个工作日内</strong>处理完毕；</li>
              <li>处理完成后，本站将通过邮件将处理结果通知投诉人；</li>
              <li>对于明显不构成侵权或权利归属无法确认的通知，本站将回复说明情况并请投诉人补充材料。</li>
            </ol>
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-12">
            <h2 class="h4 mb-3">五、反通知与内容恢复</h2>
            <ul>
              <li>被投诉方若认为被删除的内容不构成侵权，可向本站提交<strong>反通知</strong>，说明不构成侵权的理由并附相关证明材料，通过同一邮箱发送；</li>
              <li>本站收到反通知后将转送投诉人；投诉人在合理期限内未再提出投诉的，本站可恢复被删除的内容；</li>
              <li>投诉人与被投诉方之间的争议未解决的，本站有权暂不恢复相关内容。</li>
            </ul>
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-12">
            <h2 class="h4 mb-3">六、注意事项</h2>
            <ul>
              <li>因提交虚假材料或恶意投诉（包括恶意反通知）给他人或本站造成损失的，投诉人（或反通知提交人）应依法承担赔偿责任；</li>
              <li>本站对反复发布侵权内容的用户，有权依据<a href="/terms">用户协议</a>限制或终止其账号使用；</li>
              <li>本页仅为侵权投诉的受理说明，不构成法律意见。</li>
            </ul>
          </div>
        </div>

        <div class="row">
          <div class="col-12">
            <h2 class="h4 mb-3">七、其他</h2>
            <p class="mb-0">除知识产权以外的其他权益投诉（如名誉权、隐私权等），同样适用本页流程。一般问题请见<a href="/about">关于</a>页面的联系方式。</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Banner from '../components/Banner.vue'

export default {
  name: 'Infringement',
  components: {
    Banner
  }
}
</script>
