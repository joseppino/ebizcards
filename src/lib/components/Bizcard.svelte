<script lang="ts">
  let { 
    fullName = 'Jane Doe',
    jobTitle = 'Software Tester'

   } = $props();
</script>

<div class="bizcard">
    <p>{fullName}</p>
    <p>{jobTitle}</p>
    <div>
      <i class="fa-regular fa-envelope"></i>
      <a href="mailto:jane.doe@example.com">jane.doe@example.com</a>
    </div>
    <div>
      <i class="fa-solid fa-mobile-screen-button"></i>
      <a href="tel:+447779096754">+44 7779096754</a>
    </div>
</div>

<style>
  .bizcard {
    max-width: 360px;
    max-height: 237px;
    height: 237px;
    width: 360px;
    border: 1px solid black;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }
</style>