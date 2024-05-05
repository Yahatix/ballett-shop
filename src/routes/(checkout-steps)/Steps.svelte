<script lang="ts">
  let { step = 1 } = $props();
</script>

<ul class="steps" style="view-transition-name: step;">
  <li class="step" class:step-primary={step >= 1}>Zusätzliche informationen</li>
  <li class="step" class:step-primary={step >= 2}>Bezahlen</li>
  <li class="step" class:step-primary={step >= 3}>Fertig</li>
</ul>
